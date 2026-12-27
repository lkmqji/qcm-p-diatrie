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

const FIREBASE_PROJECT_ID = 'qcm-pediatr';
const FIREBASE_ISSUER = `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`;
const FIREBASE_JWKS_URL = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
const DEFAULT_ALLOWED_EMAILS = ['majeurdepromowb@gmail.com'];
const DEFAULT_ALLOWED_HOSTS = ['qcm-p-diatrie-coral.vercel.app'];

const MAX_PROMPT_CHARS = 120000;
const MAX_SYSTEM_CHARS = 80000;
const MAX_OUTPUT_TOKENS_CAP = 3000;
const GLOBAL_DEADLINE_MS = 24000;
const AUTH_QUARANTINE_MS = 30 * 60 * 1000; // 30 min
const RATE_LIMIT_QUARANTINE_MS = 60 * 1000; // 60 s
const MODEL_404_QUARANTINE_MS = 10 * 60 * 1000; // 10 min
const IP_RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 min
const IP_RATE_LIMIT_MAX_REQUESTS = 30;
const JWKS_CACHE_TTL_MS = 60 * 60 * 1000; // 1 h
const RESPONSE_CACHE_TTL_MS = 5 * 60 * 1000; // 5 min
const RESPONSE_CACHE_MAX_ENTRIES = 64;

let rrCounter = 0;
let lastWorkingModel = null;
const keyQuarantine = new Map();   // key -> expiry timestamp
const modelQuarantine = new Map(); // model -> expiry timestamp
const ipRateBuckets = new Map();   // ip -> { count, resetAt }
const responseCache = new Map();   // cacheKey -> { text, modelUsed, expiresAt }

let jwksCache = { keys: [], expiresAt: 0 };
let customAuthVerifierForTests = null;

export function resetServerCircuitBreaker() {
  rrCounter = 0;
  lastWorkingModel = null;
  keyQuarantine.clear();
  modelQuarantine.clear();
  ipRateBuckets.clear();
  responseCache.clear();
  customAuthVerifierForTests = null;
}

function emitAiMetric({ status, modelUsed = null, latencyMs = 0, attempts = 0, errorCode = null, cached = false }) {
  try {
    console.log(JSON.stringify({
      event: 'ai_proxy_request',
      ts: new Date().toISOString(),
      status,
      modelUsed,
      latencyMs,
      attempts,
      errorCode,
      cached,
    }));
  } catch { /* ignore */ }
}

async function computeResponseCacheKey(prompt, systemInstruction, maxTokens, responseMimeType, preferredModel) {
  const raw = `${preferredModel || ''}\u0000${responseMimeType || ''}\u0000${maxTokens}\u0000${systemInstruction || ''}\u0000${prompt}`;
  try {
    const subtle = globalThis.crypto?.subtle;
    if (subtle) {
      const digest = await subtle.digest('SHA-256', new TextEncoder().encode(raw));
      return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
    }
  } catch { /* fallback below */ }
  return `${raw.length}:${raw.slice(0, 128)}:${raw.slice(-128)}`;
}

function getCachedAiResponse(cacheKey) {
  const entry = responseCache.get(cacheKey);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    responseCache.delete(cacheKey);
    return null;
  }
  return entry;
}

function setCachedAiResponse(cacheKey, text, modelUsed) {
  if (responseCache.size >= RESPONSE_CACHE_MAX_ENTRIES) {
    const firstKey = responseCache.keys().next().value;
    if (firstKey !== undefined) responseCache.delete(firstKey);
  }
  responseCache.set(cacheKey, {
    text,
    modelUsed,
    expiresAt: Date.now() + RESPONSE_CACHE_TTL_MS,
  });
}

export function setAuthVerifierForTests(fn) {
  customAuthVerifierForTests = typeof fn === 'function' ? fn : null;
}

function getAllowedEmails() {
  const envObj = (typeof process !== 'undefined' && process && process.env) ? process.env : {};
  const raw = String(envObj.AI_ALLOWED_EMAILS || '').trim();
  if (!raw) return [...DEFAULT_ALLOWED_EMAILS];
  const parsed = raw
    .split(/[\n,;]+/)
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return parsed.length > 0 ? Array.from(new Set(parsed)) : [...DEFAULT_ALLOWED_EMAILS];
}

function getAllowedHosts() {
  const envObj = (typeof process !== 'undefined' && process && process.env) ? process.env : {};
  const raw = String(envObj.ALLOWED_ORIGINS || '').trim();
  if (!raw) return [...DEFAULT_ALLOWED_HOSTS];
  const parsed = raw
    .split(/[\n,;]+/)
    .map((h) => h.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, ''))
    .filter(Boolean);
  return Array.from(new Set([...DEFAULT_ALLOWED_HOSTS, ...parsed]));
}

function isAllowedOrigin(origin) {
  if (!origin) return true;
  if (origin === 'capacitor://localhost' || origin === 'ionic://localhost') return true;
  try {
    const url = new URL(origin);
    const host = url.hostname.toLowerCase();
    if (host === 'localhost' || host === '127.0.0.1') return true;
    const allowedHosts = getAllowedHosts();
    return allowedHosts.includes(host);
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
    : `https://${DEFAULT_ALLOWED_HOSTS[0]}`;
  return {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Pedia-Client, Authorization',
    'Vary': 'Origin',
  };
}

function getClientIp(req) {
  try {
    // Prefer trusted Vercel Edge forwarded IP header to prevent client X-Forwarded-For spoofing
    const vercelIp = req?.headers?.get?.('x-vercel-forwarded-for') || '';
    if (vercelIp) return vercelIp.split(',')[0].trim() || 'unknown';
    const realIp = req?.headers?.get?.('x-real-ip') || '';
    if (realIp) return realIp.trim() || 'unknown';
    const fwd = req?.headers?.get?.('x-forwarded-for') || '';
    if (fwd) {
      const hops = fwd.split(',').map((s) => s.trim()).filter(Boolean);
      return hops[hops.length - 1] || 'unknown';
    }
    return 'unknown';
  } catch {
    return 'unknown';
  }
}

function checkIpRateLimit(ip) {
  const now = Date.now();
  if (ipRateBuckets.size > 500) {
    for (const [k, v] of ipRateBuckets.entries()) {
      if (now > v.resetAt) ipRateBuckets.delete(k);
    }
  }
  const bucket = ipRateBuckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    ipRateBuckets.set(ip, { count: 1, resetAt: now + IP_RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (bucket.count >= IP_RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }
  bucket.count += 1;
  return true;
}

function base64UrlDecodeToBytes(input) {
  const padded = String(input || '').replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  const b64 = padded + '='.repeat(padLen);
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes;
}

function base64UrlDecodeToString(input) {
  const bytes = base64UrlDecodeToBytes(input);
  return new TextDecoder('utf-8').decode(bytes);
}

async function fetchFirebaseJwks(forceRefresh = false) {
  const now = Date.now();
  if (!forceRefresh && jwksCache.keys.length > 0 && now < jwksCache.expiresAt) {
    return jwksCache.keys;
  }
  const res = await fetch(FIREBASE_JWKS_URL, { method: 'GET' });
  if (!res.ok) {
    throw new Error(`JWKS_FETCH_FAILED:${res.status}`);
  }
  const data = await res.json();
  const keys = Array.isArray(data?.keys) ? data.keys : [];
  jwksCache = { keys, expiresAt: now + JWKS_CACHE_TTL_MS };
  return keys;
}

export async function verifyFirebaseIdToken(token) {
  if (customAuthVerifierForTests) {
    return customAuthVerifierForTests(token);
  }
  if (!token || typeof token !== 'string') {
    return { ok: false, reason: 'missing_token' };
  }
  const parts = token.split('.');
  if (parts.length !== 3) {
    return { ok: false, reason: 'malformed_token' };
  }

  let header;
  let payload;
  try {
    header = JSON.parse(base64UrlDecodeToString(parts[0]));
    payload = JSON.parse(base64UrlDecodeToString(parts[1]));
  } catch {
    return { ok: false, reason: 'invalid_json' };
  }

  if (!header || header.alg !== 'RS256' || !header.kid) {
    return { ok: false, reason: 'invalid_header' };
  }

  const nowSec = Math.floor(Date.now() / 1000);
  if (!payload || payload.aud !== FIREBASE_PROJECT_ID || payload.iss !== FIREBASE_ISSUER) {
    return { ok: false, reason: 'invalid_claims' };
  }
  if (!payload.sub || typeof payload.sub !== 'string') {
    return { ok: false, reason: 'missing_sub' };
  }
  if (Number(payload.exp) <= nowSec - 30) {
    return { ok: false, reason: 'expired_token' };
  }
  if (Number(payload.iat) > nowSec + 300) {
    return { ok: false, reason: 'future_token' };
  }

  let keys;
  try {
    keys = await fetchFirebaseJwks(false);
  } catch {
    return { ok: false, reason: 'jwks_unavailable' };
  }

  let jwk = keys.find((k) => k && k.kid === header.kid);
  if (!jwk) {
    try {
      keys = await fetchFirebaseJwks(true);
      jwk = keys.find((k) => k && k.kid === header.kid);
    } catch {
      return { ok: false, reason: 'jwks_unavailable' };
    }
  }
  if (!jwk) {
    return { ok: false, reason: 'unknown_kid' };
  }

  try {
    const subtle = globalThis.crypto?.subtle;
    if (!subtle) {
      return { ok: false, reason: 'crypto_unavailable' };
    }
    const cryptoKey = await subtle.importKey(
      'jwk',
      jwk,
      { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
      false,
      ['verify']
    );
    const dataBytes = new TextEncoder().encode(`${parts[0]}.${parts[1]}`);
    const sigBytes = base64UrlDecodeToBytes(parts[2]);
    const valid = await subtle.verify('RSASSA-PKCS1-v1_5', cryptoKey, sigBytes, dataBytes);
    if (!valid) {
      return { ok: false, reason: 'invalid_signature' };
    }
  } catch {
    return { ok: false, reason: 'verify_error' };
  }

  return {
    ok: true,
    uid: payload.sub,
    email: typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '',
    emailVerified: payload.email_verified === true,
  };
}

function extractBearerToken(req) {
  const authHeader = req?.headers?.get?.('authorization') || req?.headers?.get?.('Authorization') || '';
  const match = String(authHeader).match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : '';
}

async function authorizeRequest(req) {
  const token = extractBearerToken(req);
  if (!token) {
    return {
      ok: false,
      status: 401,
      error: 'AI_AUTH_REQUIRED',
      message: 'Connectez-vous avec votre compte Google principal autorisé pour utiliser l’IA.',
    };
  }
  const verified = await verifyFirebaseIdToken(token);
  if (!verified || !verified.ok) {
    return {
      ok: false,
      status: 401,
      error: 'AI_AUTH_REQUIRED',
      message: 'Session expirée ou non authentifiée. Reconnectez-vous avec votre compte autorisé.',
    };
  }
  const allowedEmails = getAllowedEmails();
  if (!verified.emailVerified || !verified.email || !allowedEmails.includes(verified.email)) {
    return {
      ok: false,
      status: 403,
      error: 'AI_FORBIDDEN_ACCOUNT',
      message: 'L’assistant IA serveur est réservé exclusivement au compte principal autorisé.',
    };
  }
  return { ok: true, user: verified };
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

  // Lightweight GET health/status probe — rate-limited & detailed diagnostics only for authorized account
  if (req && req.method === 'GET') {
    const probeIp = getClientIp(req);
    if (!checkIpRateLimit(probeIp)) {
      return jsonResponse(
        { error: 'AI_RATE_LIMITED', message: 'Trop de requêtes. Réessayez dans une minute.', retryable: true },
        429,
        headers
      );
    }
    const auth = await authorizeRequest(req);
    if (!auth.ok) {
      return jsonResponse(
        {
          status: serverKeys.length > 0 ? 'ready' : 'unconfigured',
          authRequired: true,
        },
        200,
        headers
      );
    }
    const healthyKeyCount = countHealthyKeys(serverKeys);
    const activeModel = (lastWorkingModel && configuredModels.includes(lastWorkingModel))
      ? lastWorkingModel
      : configuredModels[0];
    return jsonResponse(
      {
        status: serverKeys.length > 0 ? 'ready' : 'unconfigured',
        authRequired: true,
        authorized: true,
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

  // Rate limit per IP
  const clientIp = getClientIp(req);
  if (!checkIpRateLimit(clientIp)) {
    return jsonResponse(
      {
        error: 'AI_RATE_LIMITED',
        message: 'Trop de requêtes IA en peu de temps. Réessayez dans une minute.',
        retryable: true,
      },
      429,
      headers
    );
  }

  // Strict account authorization: only majeurdepromowb@gmail.com (or AI_ALLOWED_EMAILS)
  const auth = await authorizeRequest(req);
  if (!auth.ok) {
    return jsonResponse(
      {
        error: auth.error,
        message: auth.message,
        retryable: false,
      },
      auth.status,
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

  // Server-side L1 response cache for identical deterministic prompts (TTL 5 min)
  const cacheKey = await computeResponseCacheKey(prompt, systemInstruction, maxTokens, responseMimeType, preferredModel);
  const cachedHit = getCachedAiResponse(cacheKey);
  if (cachedHit) {
    const latencyMs = Date.now() - startTime;
    emitAiMetric({ status: 200, modelUsed: cachedHit.modelUsed, latencyMs, attempts: 0, cached: true });
    return jsonResponse(
      {
        text: cachedHit.text,
        modelUsed: cachedHit.modelUsed,
        latencyMs,
        via: 'vercel-ai',
        cached: true,
      },
      200,
      headers
    );
  }

  const deadline = startTime + GLOBAL_DEADLINE_MS;
  const deadKeys = new Set();
  const errors = [];
  let sawRateLimit = false;
  let totalAttempts = 0;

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
      totalAttempts++;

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
        setCachedAiResponse(cacheKey, text, model);
        const latencyMs = Date.now() - startTime;
        emitAiMetric({ status: 200, modelUsed: model, latencyMs, attempts: totalAttempts, cached: false });
        return jsonResponse(
          {
            text,
            modelUsed: model,
            latencyMs,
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

  // Server-side log only — never leak internal key slots or upstream error strings to client
  try {
    if (errors.length > 0) {
      console.error('[api/ai] Upstream cascade exhausted:', JSON.stringify(errors));
    }
  } catch { /* ignore */ }

  const latencyMs = Date.now() - startTime;
  const allAuthFailed = deadKeys.size === orderedKeys.length;
  if (allAuthFailed) {
    emitAiMetric({ status: 503, latencyMs, attempts: totalAttempts, errorCode: 'AI_UPSTREAM_AUTH' });
    return jsonResponse(
      {
        error: 'AI_UPSTREAM_AUTH',
        message: 'Service IA temporairement en maintenance côté serveur.',
        retryable: false,
      },
      503,
      headers
    );
  }

  if (sawRateLimit) {
    emitAiMetric({ status: 429, latencyMs, attempts: totalAttempts, errorCode: 'AI_RATE_LIMITED' });
    return jsonResponse(
      {
        error: 'AI_RATE_LIMITED',
        message: 'Service IA momentanément saturé. Réessayez dans quelques instants.',
        retryable: true,
      },
      429,
      headers
    );
  }

  emitAiMetric({ status: 502, latencyMs, attempts: totalAttempts, errorCode: 'AI_UNAVAILABLE' });
  return jsonResponse(
    {
      error: 'AI_UNAVAILABLE',
      message: 'Le service IA est momentanément indisponible. Réessayez dans un instant.',
      retryable: true,
    },
    502,
    headers
  );
}
