export const config = {
  runtime: 'edge',
};

export const DEFAULT_FLASH_MODELS = [
  'gemini-3-flash-preview',
  'gemini-3.5-flash-lite',
  'gemini-flash-lite-latest',
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite',
];

const MAX_PROMPT_CHARS = 120000;
const MAX_SYSTEM_CHARS = 80000;
const MAX_OUTPUT_TOKENS_CAP = 3000;
const GLOBAL_DEADLINE_MS = 24000;
const AUTH_QUARANTINE_MS = 30 * 60 * 1000; // 30 min
const RATE_LIMIT_QUARANTINE_MS = 60 * 1000; // 60 s
const MODEL_404_QUARANTINE_MS = 10 * 60 * 1000; // 10 min

let rrCounter = 0;
let lastWorkingModel = null;
const keyQuarantine = new Map();   // key -> expiry timestamp
const modelQuarantine = new Map(); // model -> expiry timestamp

export function resetServerCircuitBreaker() {
  rrCounter = 0;
  lastWorkingModel = null;
  keyQuarantine.clear();
  modelQuarantine.clear();
}

function isAllowedOrigin(origin) {
  if (!origin) return true;
  if (origin === 'capacitor://localhost' || origin === 'ionic://localhost') return true;
  try {
    const url = new URL(origin);
    const host = url.hostname.toLowerCase();
    if (host === 'localhost' || host === '127.0.0.1') return true;
    if (host.endsWith('.vercel.app')) return true;
    return false;
  } catch {
    return false;
  }
}

function buildCorsHeaders(req) {
  const origin = (req && req.headers && typeof req.headers.get === 'function')
    ? (req.headers.get('origin') || '')
    : '';
  const allowOrigin = (origin && isAllowedOrigin(origin))
    ? origin
    : 'https://qcm-p-diatrie-coral.vercel.app';
  return {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Pedia-Client',
    'Vary': 'Origin',
  };
}

function loadServerKeys() {
  const envObj = (typeof process !== 'undefined' && process && process.env) ? process.env : {};
  const chunks = [
    envObj.GEMINI_API_KEYS || '',
    envObj.GEMINI_API_KEY || '',
    envObj.GOOGLE_GENERATIVE_AI_API_KEY || '',
  ];
  for (let i = 1; i <= 5; i++) {
    if (envObj[`GEMINI_API_KEY_${i}`]) {
      chunks.push(envObj[`GEMINI_API_KEY_${i}`]);
    }
  }

  const parsed = chunks
    .join('\n')
    .split(/[\n,;]+/)
    .map((k) => k.trim())
    .filter(Boolean);

  return Array.from(new Set(parsed));
}

function loadConfiguredModels() {
  const envObj = (typeof process !== 'undefined' && process && process.env) ? process.env : {};
  const rawModels = String(envObj.GEMINI_MODELS || '').trim();
  if (!rawModels) {
    return [...DEFAULT_FLASH_MODELS];
  }
  const parsed = rawModels
    .split(/[\n,;]+/)
    .map((m) => m.trim())
    .filter((m) => m.length > 0 && m.toLowerCase().includes('flash'));
  const unique = Array.from(new Set(parsed));
  return unique.length > 0 ? unique : [...DEFAULT_FLASH_MODELS];
}

function isQuarantined(map, key) {
  if (!map.has(key)) return false;
  if (Date.now() > map.get(key)) {
    map.delete(key);
    return false;
  }
  return true;
}

function countHealthyKeys(keys) {
  let healthy = 0;
  for (const k of keys) {
    if (!isQuarantined(keyQuarantine, k)) healthy++;
  }
  return healthy;
}

function jsonResponse(body, status, headers) {
  return new Response(JSON.stringify(body), { status, headers });
}

async function callUpstreamModel(
  model,
  prompt,
  systemInstruction,
  maxTokens,
  apiKey,
  responseMimeType,
  timeoutMs,
  allowThinkingDisable = true
) {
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

  const effectiveTimeoutMs = Math.max(1500, Math.min(timeoutMs, generationConfig.maxOutputTokens >= 2000 ? 22000 : 12000));
  const controller = typeof AbortController === 'function' ? new AbortController() : null;
  const timeoutId = controller ? setTimeout(() => controller.abort(), effectiveTimeoutMs) : null;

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

      if (
        response.status === 400 &&
        allowThinkingDisable &&
        supportsThinkingToggle &&
        /thinking/i.test(msg)
      ) {
        return callUpstreamModel(
          model,
          prompt,
          systemInstruction,
          maxTokens,
          apiKey,
          responseMimeType,
          timeoutMs,
          false
        );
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
  const startTime = Date.now();
  const headers = buildCorsHeaders(req);

  if (req && req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers });
  }

  const origin = (req && req.headers && typeof req.headers.get === 'function')
    ? (req.headers.get('origin') || '')
    : '';
  if (origin && !isAllowedOrigin(origin)) {
    return jsonResponse(
      { error: 'ORIGIN_NOT_ALLOWED', message: 'Origine non autorisée.', retryable: false },
      403,
      headers
    );
  }

  const serverKeys = loadServerKeys();
  const configuredModels = loadConfiguredModels();

  // Lightweight GET health/status probe (never exposes keys)
  if (req && req.method === 'GET') {
    const healthyKeyCount = countHealthyKeys(serverKeys);
    const activeModel = (lastWorkingModel && configuredModels.includes(lastWorkingModel))
      ? lastWorkingModel
      : configuredModels[0];
    return jsonResponse(
      {
        status: serverKeys.length > 0 ? 'ready' : 'unconfigured',
        keyCount: serverKeys.length,
        healthyKeyCount,
        models: configuredModels,
        activeModel,
      },
      200,
      headers
    );
  }

  if (!req || req.method !== 'POST') {
    return jsonResponse(
      { error: 'METHOD_NOT_ALLOWED', message: 'Utilisez GET ou POST.', retryable: false },
      405,
      headers
    );
  }

  if (serverKeys.length === 0) {
    return jsonResponse(
      {
        error: 'AI_NOT_CONFIGURED',
        message: 'Service IA non configuré sur le serveur Vercel.',
        retryable: false,
      },
      503,
      headers
    );
  }

  let payload;
  try {
    payload = await req.json();
  } catch {
    return jsonResponse(
      { error: 'INVALID_REQUEST', message: 'Corps JSON invalide.', retryable: false },
      400,
      headers
    );
  }

  const prompt = typeof payload?.prompt === 'string' ? payload.prompt.trim() : '';
  const systemInstruction = typeof payload?.systemInstruction === 'string' ? payload.systemInstruction.trim() : '';
  const maxTokens = Number(payload?.maxTokens) || 1024;
  const responseMimeType = typeof payload?.responseMimeType === 'string' ? payload.responseMimeType : undefined;
  const preferredModel = typeof payload?.preferredModel === 'string' ? payload.preferredModel.trim() : '';

  if (!prompt) {
    return jsonResponse(
      { error: 'INVALID_REQUEST', message: 'Le champ prompt est requis.', retryable: false },
      400,
      headers
    );
  }

  if (prompt.length > MAX_PROMPT_CHARS || systemInstruction.length > MAX_SYSTEM_CHARS) {
    return jsonResponse(
      { error: 'INVALID_REQUEST', message: 'Requête trop volumineuse.', retryable: false },
      413,
      headers
    );
  }

  const primaryModel = (preferredModel && configuredModels.includes(preferredModel) && !isQuarantined(modelQuarantine, preferredModel))
    ? preferredModel
    : (lastWorkingModel && configuredModels.includes(lastWorkingModel) && !isQuarantined(modelQuarantine, lastWorkingModel))
      ? lastWorkingModel
      : null;

  const nonQuarantinedModels = configuredModels.filter((m) => !isQuarantined(modelQuarantine, m));
  const modelBaseList = nonQuarantinedModels.length > 0 ? nonQuarantinedModels : [...configuredModels];
  const orderedModels = primaryModel
    ? [primaryModel, ...modelBaseList.filter((m) => m !== primaryModel)]
    : modelBaseList;

  const startKeyIdx = (rrCounter++) % serverKeys.length;
  const rotatedKeys = [];
  for (let i = 0; i < serverKeys.length; i++) {
    rotatedKeys.push(serverKeys[(startKeyIdx + i) % serverKeys.length]);
  }
  const healthyKeys = rotatedKeys.filter((k) => !isQuarantined(keyQuarantine, k));
  const orderedKeys = healthyKeys.length > 0 ? healthyKeys : rotatedKeys;

  const deadline = startTime + GLOBAL_DEADLINE_MS;
  const deadKeys = new Set();
  const errors = [];
  let sawRateLimit = false;

  for (const model of orderedModels) {
    if (Date.now() >= deadline) break;

    let attemptedOnModel = 0;
    let model404GlobalCount = 0;

    for (let kIdx = 0; kIdx < orderedKeys.length; kIdx++) {
      const remainingMs = deadline - Date.now();
      if (remainingMs <= 1200) break;

      const key = orderedKeys[kIdx];
      if (deadKeys.has(key)) continue;

      attemptedOnModel++;

      try {
        const text = await callUpstreamModel(
          model,
          prompt,
          systemInstruction,
          maxTokens,
          key,
          responseMimeType,
          remainingMs
        );
        lastWorkingModel = model;
        keyQuarantine.delete(key);
        modelQuarantine.delete(model);
        return jsonResponse(
          {
            text,
            modelUsed: model,
            latencyMs: Date.now() - startTime,
            via: 'vercel-ai',
          },
          200,
          headers
        );
      } catch (err) {
        const status = Number(err?.status) || (err?.name === 'AbortError' ? 504 : 500);
        const msg = String(err?.message || 'Erreur IA');
        errors.push({ model, keySlot: kIdx + 1, status, error: msg.slice(0, 180) });

        // 401 / 403 -> key invalid/suspended: quarantine 30 min & skip on all models
        if (status === 401 || status === 403 || /API_KEY_INVALID|PERMISSION_DENIED|ACCOUNT_STATE_INVALID/i.test(msg)) {
          deadKeys.add(key);
          keyQuarantine.set(key, Date.now() + AUTH_QUARANTINE_MS);
          continue;
        }

        // 429 -> quota limit on this key: quarantine 60 s & try next key
        if (status === 429 || /RESOURCE_EXHAUSTED/i.test(msg)) {
          sawRateLimit = true;
          keyQuarantine.set(key, Date.now() + RATE_LIMIT_QUARANTINE_MS);
          continue;
        }

        // 404 restricted to new users -> try other keys on same model
        if (status === 404 && /not available to new users/i.test(msg)) {
          continue;
        }

        // Global 404 -> quarantine model 10 min & move to next model immediately
        if (status === 404 || /NOT_FOUND/i.test(msg)) {
          model404GlobalCount++;
          modelQuarantine.set(model, Date.now() + MODEL_404_QUARANTINE_MS);
          break;
        }

        // 503 -> try next key on same model
        if (status === 503 || /UNAVAILABLE|high demand/i.test(msg)) {
          continue;
        }

        // Timeout or 400 -> move to next model
        break;
      }
    }

    if (deadKeys.size === orderedKeys.length) {
      break;
    }

    if (attemptedOnModel > 0 && model404GlobalCount > 0) {
      continue;
    }
  }

  const allAuthFailed = deadKeys.size === orderedKeys.length;
  if (allAuthFailed) {
    return jsonResponse(
      {
        error: 'AI_UPSTREAM_AUTH',
        message: 'Service IA temporairement en maintenance côté serveur.',
        retryable: false,
        details: errors,
      },
      503,
      headers
    );
  }

  if (sawRateLimit) {
    return jsonResponse(
      {
        error: 'AI_RATE_LIMITED',
        message: 'Service IA momentanément saturé. Réessayez dans quelques instants.',
        retryable: true,
        details: errors,
      },
      429,
      headers
    );
  }

  return jsonResponse(
    {
      error: 'AI_UNAVAILABLE',
      message: 'Le service IA est momentanément indisponible. Réessayez dans un instant.',
      retryable: true,
      details: errors,
    },
    502,
    headers
  );
}
