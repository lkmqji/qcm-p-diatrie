export const config = {
  runtime: 'edge',
};

const ALLOWED_FLASH_MODELS = [
  'gemini-3-flash-preview',
  'gemini-3.5-flash-lite',
  'gemini-flash-lite-latest',
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite',
];

const MAX_PROMPT_CHARS = 36000;
const MAX_SYSTEM_CHARS = 18000;
const MAX_OUTPUT_TOKENS_CAP = 3000;

let rrCounter = 0;

function isAllowedOrigin(origin) {
  if (!origin) return true; // Non-browser or same-origin calls without Origin header
  try {
    const url = new URL(origin);
    const host = url.hostname.toLowerCase();
    if (host === 'localhost' || host === '127.0.0.1') return true;
    if (host.endsWith('.vercel.app')) return true;
    return false;
  } catch {
    return origin === 'capacitor://localhost' || origin === 'ionic://localhost';
  }
}

function buildCorsHeaders(req) {
  const origin = (req && req.headers && typeof req.headers.get === 'function')
    ? (req.headers.get('origin') || '')
    : '';
  const allowOrigin = (origin && isAllowedOrigin(origin)) ? origin : 'https://qcm-p-diatrie-coral.vercel.app';
  return {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Pedia-Client',
    'Vary': 'Origin',
  };
}

function loadServerKeys() {
  const envObj = (typeof process !== 'undefined' && process && process.env) ? process.env : {};
  const raw = [
    envObj.GEMINI_API_KEYS || '',
    envObj.GEMINI_API_KEY || '',
    envObj.GOOGLE_GENERATIVE_AI_API_KEY || '',
  ].join('\n');

  const parsed = raw
    .split(/[\n,;]+/)
    .map((k) => k.trim())
    .filter(Boolean);

  return Array.from(new Set(parsed));
}

async function callUpstreamModel(model, prompt, systemInstruction, maxTokens, apiKey, responseMimeType, allowThinkingDisable = true) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

  const generationConfig = {
    temperature: 0.2,
    maxOutputTokens: Math.max(16, Math.min(MAX_OUTPUT_TOKENS_CAP, Number(maxTokens) || 1024)),
  };

  if (responseMimeType === 'application/json' || responseMimeType === 'text/plain') {
    generationConfig.responseMimeType = responseMimeType;
  }

  const supportsThinkingToggle = model.includes('gemini-3-flash-preview') || model.includes('gemini-2.5-flash');
  if (allowThinkingDisable && supportsThinkingToggle) {
    generationConfig.thinkingConfig = { thinkingBudget: 0 };
  }

  const body = {
    contents: [
      {
        role: 'user',
        parts: [{ text: prompt }],
      },
    ],
    generationConfig,
  };

  if (systemInstruction) {
    body.systemInstruction = {
      parts: [{ text: systemInstruction }],
    };
  }

  const controller = typeof AbortController === 'function' ? new AbortController() : null;
  const timeoutMs = generationConfig.maxOutputTokens >= 2000 ? 23000 : 12000;
  const timeoutId = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify(body),
      signal: controller ? controller.signal : undefined,
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      const msg = errData?.error?.message || response.statusText || 'Upstream error';

      // Auto-retry once without thinkingConfig if Google rejects thinkingConfig with HTTP 400
      if (
        response.status === 400 &&
        allowThinkingDisable &&
        supportsThinkingToggle &&
        /thinking/i.test(msg)
      ) {
        return callUpstreamModel(model, prompt, systemInstruction, maxTokens, apiKey, responseMimeType, false);
      }

      const err = new Error(`HTTP ${response.status}: ${msg}`);
      err.status = response.status;
      throw err;
    }

    const data = await response.json();
    const candidate = data?.candidates?.[0];
    const textPart = candidate?.content?.parts?.find((p) => p && typeof p.text === 'string' && p.text.trim());
    if (!textPart || !textPart.text) {
      const blockReason = data?.promptFeedback?.blockReason || candidate?.finishReason || 'EMPTY_CANDIDATE';
      const err = new Error(`No candidate text returned (${blockReason})`);
      err.status = 502;
      throw err;
    }

    return textPart.text.trim();
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
}

export default async function handler(req) {
  const headers = buildCorsHeaders(req);

  if (req && req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers });
  }

  const origin = (req && req.headers && typeof req.headers.get === 'function')
    ? (req.headers.get('origin') || '')
    : '';
  if (origin && !isAllowedOrigin(origin)) {
    return new Response(
      JSON.stringify({ error: 'ORIGIN_NOT_ALLOWED', message: 'Origine non autorisée.' }),
      { status: 403, headers }
    );
  }

  const serverKeys = loadServerKeys();

  // Lightweight GET health/status probe (never reveals keys)
  if (req && req.method === 'GET') {
    return new Response(
      JSON.stringify({
        status: serverKeys.length > 0 ? 'configured' : 'unconfigured',
        keyCount: serverKeys.length,
        models: ALLOWED_FLASH_MODELS,
      }),
      { status: 200, headers }
    );
  }

  if (!req || req.method !== 'POST') {
    return new Response(
      JSON.stringify({ error: 'METHOD_NOT_ALLOWED', message: 'Utilisez POST.' }),
      { status: 405, headers }
    );
  }

  if (serverKeys.length === 0) {
    return new Response(
      JSON.stringify({
        error: 'PROXY_NOT_CONFIGURED',
        message: 'Aucune clé GEMINI_API_KEYS configurée dans les variables d’environnement Vercel.',
      }),
      { status: 503, headers }
    );
  }

  let payload;
  try {
    payload = await req.json();
  } catch {
    return new Response(
      JSON.stringify({ error: 'INVALID_JSON', message: 'Corps JSON invalide.' }),
      { status: 400, headers }
    );
  }

  const prompt = typeof payload?.prompt === 'string' ? payload.prompt.trim() : '';
  const systemInstruction = typeof payload?.systemInstruction === 'string' ? payload.systemInstruction.trim() : '';
  const maxTokens = Number(payload?.maxTokens) || 1024;
  const responseMimeType = typeof payload?.responseMimeType === 'string' ? payload.responseMimeType : undefined;
  const preferredModel = typeof payload?.preferredModel === 'string' ? payload.preferredModel.trim() : '';

  if (!prompt) {
    return new Response(
      JSON.stringify({ error: 'EMPTY_PROMPT', message: 'Le champ prompt est requis.' }),
      { status: 400, headers }
    );
  }

  if (prompt.length > MAX_PROMPT_CHARS || systemInstruction.length > MAX_SYSTEM_CHARS) {
    return new Response(
      JSON.stringify({ error: 'PAYLOAD_TOO_LARGE', message: 'Requête trop volumineuse.' }),
      { status: 413, headers }
    );
  }

  const orderedModels = (preferredModel && ALLOWED_FLASH_MODELS.includes(preferredModel))
    ? [preferredModel, ...ALLOWED_FLASH_MODELS.filter((m) => m !== preferredModel)]
    : [...ALLOWED_FLASH_MODELS];

  const startKeyIdx = (rrCounter++) % serverKeys.length;
  const orderedKeys = [];
  for (let i = 0; i < serverKeys.length; i++) {
    orderedKeys.push(serverKeys[(startKeyIdx + i) % serverKeys.length]);
  }

  const deadKeys = new Set();
  const errors = [];

  for (const model of orderedModels) {
    for (let kIdx = 0; kIdx < orderedKeys.length; kIdx++) {
      const key = orderedKeys[kIdx];
      if (deadKeys.has(key)) continue;

      try {
        const text = await callUpstreamModel(
          model,
          prompt,
          systemInstruction,
          maxTokens,
          key,
          responseMimeType
        );
        return new Response(
          JSON.stringify({ text, modelUsed: model, via: 'vercel-proxy' }),
          { status: 200, headers }
        );
      } catch (err) {
        const status = Number(err?.status) || 500;
        const msg = String(err?.message || 'Erreur Gemini');
        errors.push({ model, keySlot: kIdx + 1, status, error: msg.slice(0, 180) });

        // 401 / 403 -> key or project suspended/invalid: skip this key on remaining models too
        if (status === 401 || status === 403 || /API_KEY_INVALID|PERMISSION_DENIED|ACCOUNT_STATE_INVALID/i.test(msg)) {
          deadKeys.add(key);
          continue;
        }
        // 429 / 503 / 404 -> try next key on same model first before falling back to next model
        if (status === 429 || status === 503 || status === 404) {
          continue;
        }
        // Timeout or 400 -> move to next model
        break;
      }
    }

    if (deadKeys.size === orderedKeys.length) {
      break;
    }
  }

  const allAuthFailed = deadKeys.size === orderedKeys.length;
  return new Response(
    JSON.stringify({
      error: allAuthFailed ? 'UPSTREAM_AUTH_FAILED' : 'UPSTREAM_UNAVAILABLE',
      message: allAuthFailed
        ? 'Les clés API configurées sur Vercel sont refusées par Google (401/403 : clé invalide ou projet suspendu).'
        : 'Tous les modèles Gemini Flash sont momentanément saturés ou indisponibles.',
      details: errors,
    }),
    { status: allAuthFailed ? 401 : 502, headers }
  );
}
