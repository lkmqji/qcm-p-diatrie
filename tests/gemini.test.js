import { describe, it, beforeEach, afterEach, mock } from 'node:test';
import assert from 'node:assert/strict';
import { installMockBrowserEnv } from './helpers/mockDom.js';

installMockBrowserEnv();

const geminiMod = await import('../src/services/gemini.js');
const { GeminiService, MODEL_CASCADE, cleanLatexMath, geminiService, resolveAiModuleContext, summarizeGeminiError } = geminiMod;
import proxyHandler from '../api/gemini.js';

describe('GeminiService Security, Multi-Keys, Resilience & CROQ Evaluation', () => {
  let originalFetch;

  beforeEach(() => {
    originalFetch = globalThis.fetch;
    globalThis.localStorage.clear();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    globalThis.localStorage.clear();
    mock.timers.reset();
  });

  it('does not embed any hardcoded API keys in source or defaults', () => {
    assert.equal(geminiMod.DEFAULT_GEMINI_KEYS, undefined);
    assert.equal(geminiMod.GEMINI_KEY_REGISTRY, undefined);

    const fresh = new GeminiService();
    assert.equal(fresh.apiKeys.length, 0);
    assert.equal(fresh.hasApiKeys(), false);
  });

  it('uses only valid Flash models in MODEL_CASCADE', () => {
    assert.ok(Array.isArray(MODEL_CASCADE) && MODEL_CASCADE.length >= 3);
    for (const model of MODEL_CASCADE) {
      assert.ok(model.toLowerCase().includes('flash'), `Model ${model} must be a Flash model`);
    }
    assert.deepEqual(MODEL_CASCADE, [
      'gemini-3-flash-preview',
      'gemini-3.5-flash-lite',
      'gemini-flash-lite-latest',
      'gemini-2.5-flash',
      'gemini-2.5-flash-lite'
    ]);
  });

  it('parses, trims, and deduplicates multiple user API keys (comma, semicolon, newline)', () => {
    const fresh = new GeminiService();
    fresh.setApiKey('key-alpha, key-beta\nkey-gamma; key-alpha\n  ');
    assert.deepEqual(fresh.apiKeys, ['key-alpha', 'key-beta', 'key-gamma']);
    assert.equal(fresh.hasApiKeys(), true);
    assert.equal(fresh.getKeyCount(), 3);
  });

  it('exposes window.geminiService globally for Firestore profile sync', () => {
    assert.equal(globalThis.window.geminiService, geminiService);
  });

  it('fails fast with NO_API_KEY_CONFIGURED when calling AI without user keys and server proxy is unconfigured', async () => {
    globalThis.fetch = async () => ({
      ok: false,
      status: 503,
      statusText: 'Service Unavailable',
      async json() {
        return { error: 'PROXY_NOT_CONFIGURED', message: 'Unconfigured' };
      }
    });
    const fresh = new GeminiService();
    await assert.rejects(
      () => fresh.callWithFallback('Test prompt'),
      /NO_API_KEY_CONFIGURED/
    );
  });

  it('uses Vercel server proxy (/api/gemini) seamlessly when no local keys are configured and proxy is active', async () => {
    const calls = [];
    globalThis.fetch = async (url, init) => {
      calls.push({ url: String(url), init });
      return {
        ok: true,
        status: 200,
        async json() {
          return { text: 'Explication générée par le serveur Cloud Vercel.', modelUsed: 'gemini-2.5-flash', via: 'vercel-proxy' };
        }
      };
    };

    const fresh = new GeminiService();
    const res = await fresh.callWithFallback('Explique la coqueluche');
    assert.equal(res.text, 'Explication générée par le serveur Cloud Vercel.');
    assert.equal(res.modelUsed, 'gemini-2.5-flash');
    assert.equal(calls.length, 1);
    assert.ok(calls[0].url.endsWith('/api/gemini'));
  });

  it('rotates across remaining keys when 404 is project-specific ("not available to new users") and retries without thinkingConfig on HTTP 400', async () => {
    const calls = [];
    globalThis.fetch = async (url, init) => {
      const key = init.headers['x-goog-api-key'];
      const body = JSON.parse(init.body);
      const hasThinking = Boolean(body?.generationConfig?.thinkingConfig);
      calls.push({ url: String(url), key, hasThinking });

      if (key === 'new-project-key') {
        return {
          ok: false,
          status: 404,
          statusText: 'Not Found',
          async json() {
            return { error: { message: 'This model is not available to new users.' } };
          }
        };
      }

      if (hasThinking) {
        return {
          ok: false,
          status: 400,
          statusText: 'Bad Request',
          async json() {
            return { error: { message: 'INVALID_ARGUMENT: thinkingBudget is not supported' } };
          }
        };
      }

      return {
        ok: true,
        status: 200,
        async json() {
          return {
            candidates: [{ content: { parts: [{ text: 'Succès après retry sans thinkingConfig' }] } }]
          };
        }
      };
    };

    const fresh = new GeminiService();
    fresh.setApiKey('new-project-key, mature-key');
    const res = await fresh.callWithFallback('Test 404 new user + 400 thinking retry', '', 512, { disableServerProxy: true });
    assert.equal(res.text, 'Succès après retry sans thinkingConfig');
    assert.equal(calls.length, 3);
    assert.equal(calls[0].key, 'new-project-key');
    assert.equal(calls[1].key, 'mature-key');
    assert.equal(calls[1].hasThinking, true);
    assert.equal(calls[2].key, 'mature-key');
    assert.equal(calls[2].hasThinking, false);
  });

  it('summarizes suspended service account 401 errors clearly and exposes testConnection() & api/gemini Edge handler', async () => {
    const msg = summarizeGeminiError(new Error('HTTP 401: The bound service account is deleted or disabled.'));
    assert.match(msg, /suspendu ou supprimé/i);

    // Edge handler GET health probe without env keys
    const oldEnv = process.env.GEMINI_API_KEYS;
    delete process.env.GEMINI_API_KEYS;
    delete process.env.GEMINI_API_KEY;
    try {
      const getReq = new Request('https://qcm-p-diatrie-coral.vercel.app/api/gemini', { method: 'GET' });
      const getRes = await proxyHandler(getReq);
      assert.equal(getRes.status, 200);
      const getJson = await getRes.json();
      assert.equal(getJson.status, 'unconfigured');
    } finally {
      if (oldEnv !== undefined) process.env.GEMINI_API_KEYS = oldEnv;
    }

    // testConnection clears quarantines and diagnoses suspended key
    globalThis.fetch = async (url) => {
      if (String(url).includes('/api/gemini')) {
        return {
          ok: false,
          status: 503,
          statusText: 'Service Unavailable',
          async json() { return { error: 'PROXY_NOT_CONFIGURED', message: 'Not configured' }; }
        };
      }
      return {
        ok: false,
        status: 401,
        statusText: 'Unauthorized',
        async json() { return { error: { message: 'The bound service account is deleted or disabled.' } }; }
      };
    };

    const fresh = new GeminiService();
    fresh._quarantineKey('dead-key', 60000);
    const report = await fresh.testConnection('dead-key');
    assert.equal(report.ok, false);
    assert.equal(report.testedKeyCount, 1);
    assert.equal(report.keyReports[0].ok, false);
    assert.match(report.keyReports[0].detail, /suspendu ou supprimé/i);
  });

  it('sends API key in x-goog-api-key header and NEVER leaks it in the request URL query string', async () => {
    const calls = [];
    globalThis.fetch = async (url, init) => {
      calls.push({ url: String(url), init });
      return {
        ok: true,
        status: 200,
        async json() {
          return {
            candidates: [{ content: { parts: [{ text: 'Réponse clinique validée.' }] } }]
          };
        }
      };
    };

    const fresh = new GeminiService();
    fresh.setApiKey('AIzaSySuperSecretUserKey999');

    const res = await fresh.callWithFallback('Explique la bronchiolite');
    assert.equal(res.text, 'Réponse clinique validée.');
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url.includes('?key='), false, 'API key must never appear in query string');
    assert.equal(calls[0].url.includes('AIzaSySuperSecretUserKey999'), false, 'API key must not appear anywhere in URL');
    assert.equal(calls[0].init.headers['x-goog-api-key'], 'AIzaSySuperSecretUserKey999');
  });

  it('breaks immediately to next model on 404 without wasting remaining API keys on the dead model', async () => {
    const attempted = [];
    globalThis.fetch = async (url, init) => {
      const urlStr = String(url);
      const key = init.headers['x-goog-api-key'];
      attempted.push({ url: urlStr, key });

      if (urlStr.includes(MODEL_CASCADE[0])) {
        return {
          ok: false,
          status: 404,
          statusText: 'Not Found',
          async json() {
            return { error: { message: 'Model NOT_FOUND' } };
          }
        };
      }

      return {
        ok: true,
        status: 200,
        async json() {
          return {
            candidates: [{ content: { parts: [{ text: 'Succès modèle secours' }] } }]
          };
        }
      };
    };

    const fresh = new GeminiService();
    fresh.setApiKey('key-one, key-two, key-three');

    const res = await fresh.callWithFallback('Test 404 cascade');
    assert.equal(res.modelUsed, MODEL_CASCADE[1]);
    assert.equal(res.text, 'Succès modèle secours');

    const firstModelCalls = attempted.filter(a => a.url.includes(MODEL_CASCADE[0]));
    assert.equal(firstModelCalls.length, 1, '404 must break out of key loop immediately after first attempt');
    assert.equal(fresh._isModelQuarantined(MODEL_CASCADE[0]), true, '404 model should be quarantined');
    assert.equal(fresh._isKeyQuarantined('key-one'), false, '404 must not blame/quarantine the API key');
  });

  it('rotates to next API key on 429 and quarantines the exhausted key', async () => {
    const attemptedKeys = [];
    globalThis.fetch = async (url, init) => {
      const key = init.headers['x-goog-api-key'];
      attemptedKeys.push(key);
      if (key === 'key-limited') {
        return {
          ok: false,
          status: 429,
          statusText: 'Too Many Requests',
          async json() {
            return { error: { message: 'RESOURCE_EXHAUSTED' } };
          }
        };
      }
      return {
        ok: true,
        status: 200,
        async json() {
          return {
            candidates: [{ content: { parts: [{ text: 'OK via key-fresh' }] } }]
          };
        }
      };
    };

    const fresh = new GeminiService();
    fresh.setApiKey('key-limited, key-fresh');
    const res = await fresh.callWithFallback('Test 429 rotation');

    assert.equal(res.text, 'OK via key-fresh');
    assert.deepEqual(attemptedKeys, ['key-limited', 'key-fresh']);
    assert.equal(fresh._isKeyQuarantined('key-limited'), true);
    assert.equal(fresh._isKeyQuarantined('key-fresh'), false);
    assert.equal(fresh._isModelQuarantined(MODEL_CASCADE[0]), false);
  });

  it('clears all key and model quarantines when setApiKey() is called', () => {
    const fresh = new GeminiService();
    fresh.setApiKey('old-key-1, old-key-2');
    fresh._quarantineKey('old-key-1', 15 * 60 * 1000);
    fresh._quarantineModel(MODEL_CASCADE[0], 60 * 1000);
    fresh.keyIndex = 1;

    assert.equal(fresh._isKeyQuarantined('old-key-1'), true);
    assert.equal(fresh._isModelQuarantined(MODEL_CASCADE[0]), true);

    fresh.setApiKey('new-key-1');
    assert.equal(fresh.quarantinedKeys.size, 0);
    assert.equal(fresh.quarantinedModels.size, 0);
    assert.equal(fresh.keyIndex, 0);
    assert.equal(fresh._isKeyQuarantined('old-key-1'), false);
    assert.equal(fresh._isModelQuarantined(MODEL_CASCADE[0]), false);
    assert.equal(localStorage.getItem('pedia_gemini_quarantined_keys'), '{}');
    assert.equal(localStorage.getItem('pedia_gemini_quarantined_models'), '{}');
  });

  it('skips cleanLatexMath before JSON.parse in evaluateCroq and sets responseMimeType to application/json', async () => {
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
          return {
            candidates: [{ content: { parts: [{ text: rawJsonResponse }] } }]
          };
        }
      };
    };

    const fresh = new GeminiService();
    fresh.setApiKey('valid-croq-key');

    // Direct verification that skipLatexClean leaves raw JSON wire text intact
    const rawResult = await fresh._callModel(
      MODEL_CASCADE[0],
      'Prompt',
      '',
      512,
      'valid-croq-key',
      { responseMimeType: 'application/json', skipLatexClean: true }
    );
    assert.equal(rawResult.text, rawJsonResponse);
    assert.equal(capturedBody.generationConfig.responseMimeType, 'application/json');

    // End-to-end evaluateCroq parses the JSON cleanly and then cleans LaTeX only on parsed fields
    const evalRes = await fresh.evaluateCroq(
      'Posologie paracétamol pédiatrique',
      '',
      '15 mg/kg/6h',
      '15 mg/kg toutes les 6 heures'
    );
    assert.equal(evalRes.score, 88);
    assert.equal(evalRes.isValid, true);
    assert.equal(evalRes.modelUsed, MODEL_CASCADE[0]);
    assert.ok(evalRes.feedback.includes('≤ 38°C'));
    assert.ok(evalRes.feedback.includes('10 × 2 mg/kg'));
    assert.equal(evalRes.feedback.includes('\\text'), false);
    assert.ok(evalRes.reasoningNote.includes('(1 / 2)'));
    assert.ok(evalRes.reasoningNote.includes('SpO₂'));
  });

  it('falls back cleanly to local CROQ semantic evaluator when no API key is configured and offline', async () => {
    globalThis.fetch = async () => ({
      ok: false,
      status: 503,
      statusText: 'Service Unavailable',
      async json() {
        return { error: 'PROXY_NOT_CONFIGURED', message: 'Offline test mock' };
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

    // Generic 3-letter words that are substrings of medical words (par -> paralysie, car -> cardiopathie, age -> agenesie, ton -> hypotonie, des -> deshydratation)
    const falseMatchRes = fresh.localEvaluateCroq(
      'Paralysie faciale cardiopathie congénitale hypotonie déshydratation',
      'par car ton des les une air age'
    );
    assert.equal(falseMatchRes.score, 0, 'Short unrelated substrings must not match long medical keywords');
    assert.equal(falseMatchRes.isValid, false);

    // Empty answer
    const emptyRes = fresh.localEvaluateCroq('Fièvre céphalées', '   ');
    assert.equal(emptyRes.score, 0);
    assert.equal(emptyRes.isValid, false);

    // Legitimate plural/feminine inflections and stems should still pass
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
        return {
          candidates: [{ content: { parts: [{ text: 'OK' }] } }]
        };
      }
    });

    const fresh = new GeminiService();
    fresh.setApiKey('key-cap-test');

    for (let i = 0; i < 115; i++) {
      await fresh.callWithFallback(`Prompt ${i}`);
    }
    assert.equal(fresh.callLogs.length, 100);
  });

  it('resolves module context dynamically for Psychiatrie vs Pediatrie', () => {
    assert.equal(typeof resolveAiModuleContext, 'function');
    const psyCtx = resolveAiModuleContext({ uid: 'psy_schizophrenies_1' });
    assert.equal(psyCtx.moduleId, 'psychiatrie');
    assert.equal(psyCtx.moduleName, 'Psychiatrie');
    assert.match(psyCtx.tutorTitle, /Psychiatrie/i);

    const pediaCtx = resolveAiModuleContext({ uid: 'meningo_1' });
    assert.equal(pediaCtx.moduleId, 'pediatrie');
    assert.equal(pediaCtx.moduleName, 'Pédiatrie');
  });

  it('converts LaTeX medical artifacts into readable Unicode text without mangling snake_case', () => {
    const cleaned = cleanLatexMath('Déficit = $14 \\times 3 = 42\\text{ mg/kg}$ et $\\frac{1}{2}$ avec $\\leq 38^{\\circ}C$, SpO_2 et identifiant my_var_1');
    assert.equal(cleaned.includes('\\text'), false);
    assert.equal(cleaned.includes('\\times'), false);
    assert.ok(cleaned.includes('×'));
    assert.ok(cleaned.includes('≤'));
    assert.ok(cleaned.includes('°C'));
    assert.ok(cleaned.includes('SpO₂'));
    assert.ok(cleaned.includes('my_var_1'), 'Non-medical snake_case identifiers should remain untouched');
  });
});
