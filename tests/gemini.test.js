import { describe, it, beforeEach, afterEach, mock } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { installMockBrowserEnv } from './helpers/mockDom.js';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');

installMockBrowserEnv();

const geminiMod = await import('../src/services/gemini.js');
const {
  GeminiService,
  MODEL_CASCADE,
  LEGACY_AI_STORAGE_KEYS,
  purgeLegacyAiStorage,
  cleanLatexMath,
  geminiService,
  resolveAiModuleContext,
  summarizeGeminiError
} = geminiMod;
import aiHandler, { resetServerCircuitBreaker, setAuthVerifierForTests, DEFAULT_FLASH_MODELS } from '../api/ai.js';

describe('AI Service (100% Server /api/ai, Zero Client Keys, Circuit-Breaker & CROQ)', () => {
  let originalFetch;
  let originalNavigatorDesc;
  let savedEnv;

  beforeEach(() => {
    originalFetch = globalThis.fetch;
    originalNavigatorDesc = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
    Object.defineProperty(globalThis, 'navigator', {
      value: { onLine: true },
      configurable: true
    });
    savedEnv = {
      GEMINI_API_KEYS: process.env.GEMINI_API_KEYS,
      GEMINI_API_KEY: process.env.GEMINI_API_KEY,
      GOOGLE_GENERATIVE_AI_API_KEY: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
      GEMINI_API_KEY_1: process.env.GEMINI_API_KEY_1,
      GEMINI_API_KEY_2: process.env.GEMINI_API_KEY_2,
      GEMINI_MODELS: process.env.GEMINI_MODELS,
    };
    for (const k of Object.keys(savedEnv)) delete process.env[k];
    globalThis.localStorage.clear();
    resetServerCircuitBreaker();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    if (originalNavigatorDesc) {
      Object.defineProperty(globalThis, 'navigator', originalNavigatorDesc);
    } else {
      delete globalThis.navigator;
    }
    for (const [k, v] of Object.entries(savedEnv)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
    globalThis.localStorage.clear();
    resetServerCircuitBreaker();
    mock.timers.reset();
  });

  it('removes all legacy client API key APIs and automatically purges legacy localStorage keys on boot', () => {
    assert.equal(geminiMod.DEFAULT_GEMINI_KEYS, undefined);
    assert.equal(geminiMod.GEMINI_KEY_REGISTRY, undefined);

    for (const legacyKey of LEGACY_AI_STORAGE_KEYS) {
      globalThis.localStorage.setItem(legacyKey, 'stale-value');
    }

    const fresh = new GeminiService();
    assert.equal(fresh.setApiKey, undefined);
    assert.equal(fresh.getApiKey, undefined);
    assert.equal(fresh.hasApiKeys, undefined);
    assert.equal(fresh.getKeyCount, undefined);
    assert.equal(fresh.apiKeys, undefined);

    for (const legacyKey of LEGACY_AI_STORAGE_KEYS) {
      assert.equal(globalThis.localStorage.getItem(legacyKey), null, `${legacyKey} must be purged`);
    }

    // Direct call to purgeLegacyAiStorage returns removed keys
    globalThis.localStorage.setItem('pedia_gemini_key', 'old-dead-key');
    const removed = purgeLegacyAiStorage();
    assert.deepEqual(removed, ['pedia_gemini_key']);
  });

  it('uses only valid Flash models in MODEL_CASCADE and DEFAULT_FLASH_MODELS', () => {
    assert.deepEqual(MODEL_CASCADE, DEFAULT_FLASH_MODELS);
    for (const model of MODEL_CASCADE) {
      assert.ok(model.toLowerCase().includes('flash'), `Model ${model} must be a Flash model`);
    }
  });

  it('exposes window.geminiService globally', () => {
    assert.equal(globalThis.window.geminiService, geminiService);
  });

  it('calls /api/ai exclusively with zero x-goog-api-key header and never leaks any key in URL', async () => {
    const calls = [];
    globalThis.fetch = async (url, init) => {
      calls.push({ url: String(url), init });
      return {
        ok: true,
        status: 200,
        async json() {
          return { text: 'Réponse via /api/ai', modelUsed: 'gemini-3-flash-preview', latencyMs: 120, via: 'vercel-ai' };
        }
      };
    };

    const fresh = new GeminiService();
    const res = await fresh.callWithFallback('Explique la coqueluche');
    assert.equal(res.text, 'Réponse via /api/ai');
    assert.equal(res.modelUsed, 'gemini-3-flash-preview');
    assert.equal(calls.length, 1);
    assert.ok(calls[0].url.endsWith('/api/ai'));
    assert.equal(calls[0].init.headers['x-goog-api-key'], undefined);
  });

  it('retries silently once on transient 503 error and succeeds on second attempt', async () => {
    let attempts = 0;
    globalThis.fetch = async () => {
      attempts++;
      if (attempts === 1) {
        return {
          ok: false,
          status: 503,
          statusText: 'Service Unavailable',
          async json() {
            return { error: 'AI_UNAVAILABLE', message: 'Temporarily busy', retryable: true };
          }
        };
      }
      return {
        ok: true,
        status: 200,
        async json() {
          return { text: 'Succès après retry', modelUsed: 'gemini-3-flash-preview', via: 'vercel-ai' };
        }
      };
    };

    const fresh = new GeminiService();
    const res = await fresh.callWithFallback('Test retry', '', 256, { retryDelayMs: 5 });
    assert.equal(attempts, 2);
    assert.equal(res.text, 'Succès après retry');
  });

  it('fails fast with AI_OFFLINE when navigator.onLine is false without calling fetch', async () => {
    Object.defineProperty(globalThis, 'navigator', {
      value: { onLine: false },
      configurable: true
    });
    let called = false;
    globalThis.fetch = async () => {
      called = true;
      throw new Error('should not fetch offline');
    };

    const fresh = new GeminiService();
    await assert.rejects(
      () => fresh.callWithFallback('Offline test'),
      (err) => err && err.code === 'AI_OFFLINE'
    );
    assert.equal(called, false);
    assert.match(summarizeGeminiError({ code: 'AI_OFFLINE' }), /Connexion Internet requise/i);
  });

  it('api/ai.js supports GET health probe, GEMINI_API_KEY_1..5, GEMINI_MODELS override, and circuit-breaker quarantines', async () => {
    // 1. Unconfigured probe (unauthenticated hides key details)
    const unconfRes = await aiHandler(new Request('https://qcm-p-diatrie-coral.vercel.app/api/ai', { method: 'GET' }));
    assert.equal(unconfRes.status, 200);
    const unconfJson = await unconfRes.json();
    assert.equal(unconfJson.status, 'unconfigured');
    assert.equal(unconfJson.authRequired, true);
    assert.equal(unconfJson.keyCount, undefined);

    // 2. Multi-key + GEMINI_MODELS override (authorized probe exposes diagnostics)
    process.env.GEMINI_API_KEYS = 'dead-401-key, limited-429-key';
    process.env.GEMINI_API_KEY_1 = 'healthy-key-1';
    process.env.GEMINI_MODELS = 'gemini-3-flash-preview, gemini-2.5-flash';

    setAuthVerifierForTests(async (tok) => (
      tok === 'owner-token'
        ? { ok: true, uid: 'u1', email: 'majeurdepromowb@gmail.com', emailVerified: true }
        : { ok: false, reason: 'invalid' }
    ));

    const probeRes = await aiHandler(new Request('https://qcm-p-diatrie-coral.vercel.app/api/ai', {
      method: 'GET',
      headers: { Authorization: 'Bearer owner-token' }
    }));
    const probeJson = await probeRes.json();
    assert.equal(probeJson.status, 'ready');
    assert.equal(probeJson.authorized, true);
    assert.equal(probeJson.keyCount, 3);
    assert.deepEqual(probeJson.models, ['gemini-3-flash-preview', 'gemini-2.5-flash']);

    // 3. Rotation + quarantine on 401 and 429 -> succeeds on healthy-key-1
    const triedKeys = [];
    globalThis.fetch = async (url, init) => {
      const key = init.headers['x-goog-api-key'];
      triedKeys.push(key);
      if (key === 'dead-401-key') {
        return {
          ok: false,
          status: 401,
          statusText: 'Unauthorized',
          async json() { return { error: { message: 'API_KEY_INVALID' } }; }
        };
      }
      if (key === 'limited-429-key') {
        return {
          ok: false,
          status: 429,
          statusText: 'Too Many Requests',
          async json() { return { error: { message: 'RESOURCE_EXHAUSTED' } }; }
        };
      }
      return {
        ok: true,
        status: 200,
        async json() {
          return { candidates: [{ content: { parts: [{ text: 'OK depuis serveur multi-clés' }] } }] };
        }
      };
    };

    const postReq = new Request('https://qcm-p-diatrie-coral.vercel.app/api/ai', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: 'https://localhost',
        Authorization: 'Bearer owner-token'
      },
      body: JSON.stringify({ prompt: 'Test rotation serveur' })
    });
    const postRes = await aiHandler(postReq);
    assert.equal(postRes.status, 200);
    assert.equal(postRes.headers.get('Access-Control-Allow-Origin'), 'https://localhost');
    const postJson = await postRes.json();
    assert.equal(postJson.text, 'OK depuis serveur multi-clés');
    assert.equal(postJson.via, 'vercel-ai');
    assert.ok(triedKeys.includes('healthy-key-1'));

    // Health probe reflects quarantined dead/limited keys
    const afterProbe = await (await aiHandler(new Request('https://qcm-p-diatrie-coral.vercel.app/api/ai', {
      method: 'GET',
      headers: { Authorization: 'Bearer owner-token' }
    }))).json();
    assert.equal(afterProbe.healthyKeyCount, 1);
  });

  it('api/ai.js locks access exclusively to majeurdepromowb@gmail.com and blocks foreign origins', async () => {
    process.env.GEMINI_API_KEYS = 'secret-k1';
    setAuthVerifierForTests(async (tok) => {
      if (tok === 'owner-token') return { ok: true, uid: 'u1', email: 'majeurdepromowb@gmail.com', emailVerified: true };
      if (tok === 'other-token') return { ok: true, uid: 'u2', email: 'autre@gmail.com', emailVerified: true };
      if (tok === 'unverified-owner') return { ok: true, uid: 'u1', email: 'majeurdepromowb@gmail.com', emailVerified: false };
      return { ok: false, reason: 'invalid' };
    });

    // Foreign *.vercel.app origin must be blocked (403 ORIGIN_NOT_ALLOWED)
    const badOriginRes = await aiHandler(new Request('https://qcm-p-diatrie-coral.vercel.app/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: 'https://evil-app.vercel.app' },
      body: JSON.stringify({ prompt: 'Hi' })
    }));
    assert.equal(badOriginRes.status, 403);
    assert.equal((await badOriginRes.json()).error, 'ORIGIN_NOT_ALLOWED');

    // Missing token -> 401 AI_AUTH_REQUIRED
    const noTokRes = await aiHandler(new Request('https://qcm-p-diatrie-coral.vercel.app/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: 'Hi' })
    }));
    assert.equal(noTokRes.status, 401);
    assert.equal((await noTokRes.json()).error, 'AI_AUTH_REQUIRED');

    // Other verified Google account -> 403 AI_FORBIDDEN_ACCOUNT
    const otherRes = await aiHandler(new Request('https://qcm-p-diatrie-coral.vercel.app/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer other-token' },
      body: JSON.stringify({ prompt: 'Hi' })
    }));
    assert.equal(otherRes.status, 403);
    assert.equal((await otherRes.json()).error, 'AI_FORBIDDEN_ACCOUNT');

    // Unverified owner email -> 403 AI_FORBIDDEN_ACCOUNT
    const unvRes = await aiHandler(new Request('https://qcm-p-diatrie-coral.vercel.app/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer unverified-owner' },
      body: JSON.stringify({ prompt: 'Hi' })
    }));
    assert.equal(unvRes.status, 403);
    assert.equal((await unvRes.json()).error, 'AI_FORBIDDEN_ACCOUNT');

    // Verify summarizeGeminiError messages
    assert.match(summarizeGeminiError({ code: 'AI_AUTH_REQUIRED' }), /compte Google principal autorisé/i);
    assert.match(summarizeGeminiError({ code: 'AI_FORBIDDEN_ACCOUNT' }), /réservé exclusivement/i);
  });

  it('api/ai.js retries without thinkingConfig on HTTP 400 and skips global 404 model immediately', async () => {
    process.env.GEMINI_API_KEYS = 'k1';
    process.env.GEMINI_MODELS = 'gemini-3-flash-preview, gemini-2.5-flash';
    setAuthVerifierForTests(async () => ({ ok: true, uid: 'u1', email: 'majeurdepromowb@gmail.com', emailVerified: true }));

    const calls = [];
    globalThis.fetch = async (url, init) => {
      const body = JSON.parse(init.body);
      const hasThinking = Boolean(body?.generationConfig?.thinkingConfig);
      calls.push({ url: String(url), hasThinking });

      if (String(url).includes('gemini-3-flash-preview')) {
        return {
          ok: false,
          status: 404,
          statusText: 'Not Found',
          async json() { return { error: { message: 'Model NOT_FOUND' } }; }
        };
      }
      if (hasThinking) {
        return {
          ok: false,
          status: 400,
          statusText: 'Bad Request',
          async json() { return { error: { message: 'thinkingBudget not supported' } }; }
        };
      }
      return {
        ok: true,
        status: 200,
        async json() {
          return { candidates: [{ content: { parts: [{ text: 'Fallback réussi' }] } }] };
        }
      };
    };

    const res = await aiHandler(new Request('https://qcm-p-diatrie-coral.vercel.app/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer owner-token' },
      body: JSON.stringify({ prompt: 'Test 404 + 400' })
    }));
    assert.equal(res.status, 200);
    const json = await res.json();
    assert.equal(json.modelUsed, 'gemini-2.5-flash');
    assert.equal(json.text, 'Fallback réussi');
    assert.equal(calls.length, 3);
    assert.equal(calls[1].hasThinking, true);
    assert.equal(calls[2].hasThinking, false);
  });

  it('skips cleanLatexMath before JSON.parse in evaluateCroq and cleans parsed fields', async () => {
    let capturedBody = null;
    const rawJsonResponse = JSON.stringify({
      score: 88,
      isValid: true,
      feedback: 'Ligne 1\nSeuil $\\leq 38^{\\circ}C$ et posologie $10 \\times 2\\text{ mg/kg}$ validée.',
      reasoningNote: 'Demi-dose $\\frac{1}{2}$ et SpO_2 à surveiller.'
    });

    globalThis.fetch = async (url, init) => {
      capturedBody = JSON.parse(init.body);
      return {
        ok: true,
        status: 200,
        async json() {
          return { text: rawJsonResponse, modelUsed: MODEL_CASCADE[0], via: 'vercel-ai' };
        }
      };
    };

    const fresh = new GeminiService();
    const evalRes = await fresh.evaluateCroq(
      'Posologie paracétamol pédiatrique',
      '',
      '15 mg/kg/6h',
      '15 mg/kg toutes les 6 heures'
    );
    assert.equal(capturedBody.responseMimeType, 'application/json');
    assert.equal(evalRes.score, 88);
    assert.equal(evalRes.isValid, true);
    assert.ok(evalRes.feedback.includes('≤ 38°C'));
    assert.ok(evalRes.feedback.includes('10 × 2 mg/kg'));
    assert.equal(evalRes.feedback.includes('\\text'), false);
    assert.ok(evalRes.reasoningNote.includes('(1 / 2)'));
    assert.ok(evalRes.reasoningNote.includes('SpO₂'));
  });

  it('falls back cleanly to local CROQ semantic evaluator when service is unavailable', async () => {
    globalThis.fetch = async () => ({
      ok: false,
      status: 503,
      statusText: 'Service Unavailable',
      async json() {
        return { error: 'AI_NOT_CONFIGURED', message: 'Offline test mock' };
      }
    });
    const fresh = new GeminiService();
    const res = await fresh.evaluateCroq(
      'Signes de méningite',
      '',
      'Fièvre céphalées vomissements raideur nucale',
      'Fièvre avec céphalées, vomissements et raideur nucale'
    );
    assert.equal(res.isValid, true);
    assert.ok(res.score >= 75);
  });

  it('localEvaluateCroq rejects generic 3-char substring false matches while accepting legitimate medical inflections', () => {
    const fresh = new GeminiService();
    const falseMatchRes = fresh.localEvaluateCroq(
      'Paralysie faciale cardiopathie congénitale hypotonie déshydratation',
      'par car ton des les une air age'
    );
    assert.equal(falseMatchRes.score, 0);
    assert.equal(falseMatchRes.isValid, false);

    const stemRes = fresh.localEvaluateCroq(
      'Céphalées vomissements raideurs méningées',
      'Céphalée vomissement raideur méningée'
    );
    assert.equal(stemRes.isValid, true);
    assert.equal(stemRes.score, 100);
  });

  it('caps callLogs at 100 entries to prevent unbounded memory growth', async () => {
    globalThis.fetch = async () => ({
      ok: true,
      status: 200,
      async json() {
        return { text: 'OK', modelUsed: MODEL_CASCADE[0], via: 'vercel-ai' };
      }
    });

    const fresh = new GeminiService();
    for (let i = 0; i < 115; i++) {
      await fresh.callWithFallback(`Prompt ${i}`);
    }
    assert.equal(fresh.callLogs.length, 100);
  });

  it('resolves module context dynamically for Psychiatrie vs Pediatrie', () => {
    const psyCtx = resolveAiModuleContext({ uid: 'psy_schizophrenies_1' });
    assert.equal(psyCtx.moduleId, 'psychiatrie');
    assert.match(psyCtx.tutorTitle, /Psychiatrie/i);

    const pediaCtx = resolveAiModuleContext({ uid: 'meningo_1' });
    assert.equal(pediaCtx.moduleId, 'pediatrie');
  });

  it('converts LaTeX medical artifacts into readable Unicode text without mangling snake_case', () => {
    const cleaned = cleanLatexMath('Déficit = $14 \\times 3 = 42\\text{ mg/kg}$ et $\\frac{1}{2}$ avec $\\leq 38^{\\circ}C$, SpO_2 et identifiant my_var_1');
    assert.equal(cleaned.includes('\\text'), false);
    assert.equal(cleaned.includes('\\times'), false);
    assert.ok(cleaned.includes('×'));
    assert.ok(cleaned.includes('≤'));
    assert.ok(cleaned.includes('°C'));
    assert.ok(cleaned.includes('SpO₂'));
    assert.ok(cleaned.includes('my_var_1'));
  });

  it('accepts large clinical-case systemInstruction (>25k chars) on /api/ai without 413 PAYLOAD_TOO_LARGE', async () => {
    process.env.GEMINI_API_KEYS = 'k-large-case';
    setAuthVerifierForTests(async () => ({ ok: true, uid: 'u1', email: 'majeurdepromowb@gmail.com', emailVerified: true }));
    globalThis.fetch = async () => ({
      ok: true,
      status: 200,
      async json() {
        return { candidates: [{ content: { parts: [{ text: 'Réponse dossier long OK' }] } }] };
      }
    });

    const longSystem = 'Dossier clinique complet. '.repeat(1200); // ~30k chars
    assert.ok(longSystem.length > 25000);
    const res = await aiHandler(new Request('https://qcm-p-diatrie-coral.vercel.app/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer owner-token' },
      body: JSON.stringify({ prompt: 'Explique la question 8', systemInstruction: longSystem })
    }));
    assert.equal(res.status, 200);
    const json = await res.json();
    assert.equal(json.text, 'Réponse dossier long OK');
  });

  it('ensures api/gemini.js is removed and client bundle contains zero legacy key UI/headers', () => {
    assert.equal(fs.existsSync(path.join(ROOT_DIR, 'api', 'gemini.js')), false, 'api/gemini.js must be deleted');
    assert.equal(fs.existsSync(path.join(ROOT_DIR, 'api', 'ai.js')), true, 'api/ai.js must exist');

    const bundle = fs.readFileSync(path.join(ROOT_DIR, 'src', 'app.bundle.js'), 'utf8');
    const html = fs.readFileSync(path.join(ROOT_DIR, 'template.html'), 'utf8');

    for (const forbidden of ['settings-gemini-key', 'btn-clear-gemini-keys', 'settings-sync-gemini-keys', 'x-goog-api-key', 'NO_API_KEY_CONFIGURED', '/api/gemini']) {
      assert.equal(bundle.includes(forbidden), false, `src/app.bundle.js must not contain ${forbidden}`);
      assert.equal(html.includes(forbidden), false, `template.html must not contain ${forbidden}`);
    }
  });
});
