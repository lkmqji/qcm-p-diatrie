// Gemini AI Client Service — 100% Server-Proxied (/api/ai), Zero Client API Keys, Resilient Retry & Local Fallback
import { getActiveModuleId, findModuleById, resolveModuleIdForQuestionUid } from './moduleCatalog.js';

export function resolveAiModuleContext(question = null) {
  const uid = question && question.uid ? String(question.uid) : '';
  const activeModId = (typeof getActiveModuleId === 'function') ? getActiveModuleId() : 'pediatrie';
  const modId = (uid && typeof resolveModuleIdForQuestionUid === 'function')
    ? resolveModuleIdForQuestionUid(uid, activeModId)
    : (uid.startsWith('psy_') ? 'psychiatrie' : activeModId);
  const modMeta = (typeof findModuleById === 'function') ? findModuleById(modId) : null;

  if (modId === 'psychiatrie') {
    return {
      moduleId: 'psychiatrie',
      moduleName: 'Psychiatrie',
      specialtyTitle: 'psychiatrie et pédopsychiatrie',
      tutorTitle: 'Tuteur IA Psychiatrie',
      defaultChapter: 'Psychiatrie Générale',
      populationContext: 'le tableau clinique et les critères diagnostiques (DSM/CIM)'
    };
  }

  if (modId === 'gynecologie_5') {
    return {
      moduleId: 'gynecologie_5',
      moduleName: 'Gynécologie - Obstétrique',
      specialtyTitle: 'gynécologie et obstétrique',
      tutorTitle: 'Tuteur IA Gynécologie',
      defaultChapter: 'Gynécologie Générale',
      populationContext: "les données cliniques, l'âge gestationnel (SA), les classifications (FIGO, Bishop) et les dépistages"
    };
  }

  const title = (modMeta && modMeta.title) ? modMeta.title : 'Pédiatrie & Chirurgie Pédiatrique';
  const shortName = modId === 'pediatrie' ? 'Pédiatrie' : title;
  return {
    moduleId: modId,
    moduleName: shortName,
    specialtyTitle: modId === 'pediatrie' ? 'pédiatrie et chirurgie pédiatrique' : title.toLowerCase(),
    tutorTitle: `Tuteur IA ${shortName}`,
    defaultChapter: `${shortName} Générale`,
    populationContext: modId === 'pediatrie'
      ? "les données de l'âge de l'enfant"
      : 'les éléments sémiologiques et paracliniques clés'
  };
}

/**
 * Cascade de résilience par défaut (affichée et transmise comme modèle préféré)
 * La configuration autoritative vit côté serveur dans api/ai.js (GEMINI_MODELS).
 */
export const MODEL_CASCADE = [
  'gemini-3-flash-preview',
  'gemini-3.5-flash-lite',
  'gemini-flash-lite-latest',
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite'
];

export const DEFAULT_AI_ENDPOINT = 'https://qcm-p-diatrie-coral.vercel.app/api/ai';
export const AI_RETRY_DELAY_MS = 800;

export const LEGACY_AI_STORAGE_KEYS = [
  'pedia_gemini_key',
  'pedia_gemini_quarantined_keys',
  'pedia_gemini_quarantined_models',
  'pedia_sync_gemini_keys',
  'pedia_gemini_proxy_url'
];

/**
 * Purge définitive de toutes les anciennes clés et quarantaines locales héritées de l'ancien système BYOK.
 */
export function purgeLegacyAiStorage() {
  const removed = [];
  try {
    if (typeof localStorage === 'undefined') return removed;
    for (const key of LEGACY_AI_STORAGE_KEYS) {
      if (localStorage.getItem(key) !== null) {
        localStorage.removeItem(key);
        removed.push(key);
      }
    }
  } catch (_) {}
  return removed;
}

/**
 * Traduit une erreur brute réseau / serveur / IA en message clair sans jamais mentionner de clé API utilisateur.
 */
export function summarizeGeminiError(err) {
  const code = String((err && err.code) || '').trim();
  const msg = String((err && err.message) || err || '').trim();

  if (code === 'AI_OFFLINE' || msg.includes('AI_OFFLINE')) {
    return 'Connexion Internet requise pour utiliser l’assistant IA.';
  }
  if (code === 'AI_AUTH_REQUIRED' || msg.includes('AI_AUTH_REQUIRED')) {
    return 'Connectez-vous avec votre compte Google principal autorisé pour utiliser l’IA.';
  }
  if (code === 'AI_FORBIDDEN_ACCOUNT' || msg.includes('AI_FORBIDDEN_ACCOUNT')) {
    return 'L’assistant IA serveur est réservé exclusivement au compte principal autorisé.';
  }
  if (code === 'AI_RATE_LIMITED' || msg.includes('AI_RATE_LIMITED') || msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
    return 'Service IA momentanément saturé. Réessayez dans quelques instants.';
  }
  if (code === 'AI_UPSTREAM_AUTH' || msg.includes('AI_UPSTREAM_AUTH')) {
    return 'Service IA temporairement en maintenance côté serveur.';
  }
  if (code === 'AI_NOT_CONFIGURED' || msg.includes('AI_NOT_CONFIGURED')) {
    return 'Service IA temporairement non disponible sur le serveur.';
  }
  if (
    code === 'AI_UNAVAILABLE' ||
    msg.includes('AI_UNAVAILABLE') ||
    msg.includes('503') ||
    msg.includes('502') ||
    msg.includes('UNAVAILABLE') ||
    msg.includes('high demand')
  ) {
    return 'Le service IA est momentanément indisponible. Réessayez dans un instant.';
  }
  if (
    msg.includes('AbortError') ||
    msg.includes('aborted') ||
    msg.includes('timeout') ||
    msg.includes('Délai')
  ) {
    return 'Délai réseau dépassé lors de la connexion au service IA. Vérifiez votre connexion Internet.';
  }
  if (err && err.name === 'TypeError') {
    return 'Connexion Internet requise pour utiliser l’assistant IA.';
  }
  return msg ? (msg.length > 220 ? `${msg.slice(0, 220)}...` : msg) : 'Le service IA est momentanément indisponible.';
}

/**
 * Nettoyeur et convertisseur de formules / balises LaTeX en texte clair médical lisible.
 * Supprime les syntaxes cryptiques (\text{}, \mathbf{}, \times, \frac, etc.) générées parfois par les LLMs.
 */
export function cleanLatexMath(str) {
  if (!str || typeof str !== 'string') return '';
  let res = str;

  // 1. Délimiteurs de blocs mathématiques : $$...$$, $...$, \[...\], \(...\)
  res = res.replace(/\$\$([\s\S]*?)\$\$/g, '$1');
  res = res.replace(/\\\[([\s\S]*?)\\\]/g, '$1');
  res = res.replace(/\\\(([\s\S]*?)\\\)/g, '$1');
  res = res.replace(/\$([^\$\n]+)\$/g, '$1');

  // 2. Symboles et opérateurs mathématiques courants
  const symbols = [
    [/\\times\b/g, '×'],
    [/\\cdot\b/g, '·'],
    [/\\div\b/g, '÷'],
    [/\\pm\b/g, '±'],
    [/\\mp\b/g, '∓'],
    [/\\leq?\b/g, '≤'],
    [/\\geq?\b/g, '≥'],
    [/\\neq?\b/g, '≠'],
    [/\\approx\b/g, '≈'],
    [/\\sim\b/g, '∼'],
    [/\\equiv\b/g, '≡'],
    [/\\infty\b/g, '∞'],
    [/\\[rR]ightarrow\b|\\to\b/g, '→'],
    [/\\[lL]eftarrow\b/g, '←'],
    [/\\implies\b|\\Rightarrow\b/g, '⇒'],
    [/\\iff\b|\\Leftrightarrow\b/g, '⇔'],
    [/\\mu(?:m|g|l|mol)?\b/g, (m) => m.replace(/\\mu/, 'µ')],
    [/\\alpha\b/g, 'α'],
    [/\\beta\b/g, 'β'],
    [/\\gamma\b/g, 'γ'],
    [/\\delta\b/g, 'δ'],
    [/\\Delta\b/g, 'Δ'],
    [/\\lambda\b/g, 'λ'],
    [/\\theta\b/g, 'θ'],
    [/\\pi\b/g, 'π'],
    [/\\sigma\b/g, 'σ'],
    [/\\Sigma\b/g, 'Σ'],
    [/\\Omega\b/g, 'Ω'],
    [/\\(?:left|right)\s*([()[\]{}|])/g, '$1'],
    [/\\\{/g, '{'],
    [/\\\}/g, '}'],
    [/\\%/g, '%'],
    [/\\_/g, '_'],
    [/\\&/g, '&'],
    [/\\(?:quad|qquad|;|,|:)/g, ' '],
    [/\\\s+/g, ' '],
    [/\^\{\\circ\}\s*C\b|\^\\circ\s*C\b/g, '°C'],
    [/\^\{\\circ\}|\^\\circ/g, '°']
  ];
  for (const [re, repl] of symbols) {
    res = res.replace(re, repl);
  }

  // 3. Déballage styles Gras / Italique LaTeX : \mathbf{...}, \textbf{...}, \mathit{...}, \textit{...}
  let prev;
  do {
    prev = res;
    res = res.replace(/\\(?:mathbf|textbf)\{([^{}]+)\}/g, '**$1**');
    res = res.replace(/\\(?:mathit|textit)\{([^{}]+)\}/g, '*$1*');
  } while (res !== prev);

  // 4. Déballage texte brut : \text{...}, \mathrm{...}, \operatorname{...}, etc.
  do {
    prev = res;
    res = res.replace(/\\(?:text|mathrm|textrm|textnormal|operatorname)\{([^{}]*)\}/g, '$1');
  } while (res !== prev);

  // 5. Fractions : \(?:d)?frac{A}{B} -> (A / B)
  do {
    prev = res;
    res = res.replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1 / $2)');
  } while (res !== prev);

  // 6. Racines carrées : \sqrt{A} -> √(A)
  do {
    prev = res;
    res = res.replace(/\\sqrt(?:\[[^\]]*\])?\{([^{}]+)\}/g, '√($1)');
  } while (res !== prev);

  // 7. Commandes résiduelles : \nom{contenu} -> contenu
  do {
    prev = res;
    res = res.replace(/\\[a-zA-Z]+\{([^{}]*)\}/g, '$1');
  } while (res !== prev);

  // 8. Exposants et indices médicaux/chimiques : ^{2} -> ², _{2} -> ₂ (sans altérer les identifiants snake_case)
  const superMap = {'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','+':'⁺','-':'⁻'};
  const subMap = {'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉'};
  const toSuper = (s) => s.split('').map(c => superMap[c] || c).join('');
  const toSub = (s) => s.split('').map(c => subMap[c] || c).join('');
  res = res.replace(/\^\{([0-9+-]+)\}/g, (_, digits) => toSuper(digits));
  res = res.replace(/\^([0-9+-])/g, (m, d) => superMap[d] || m);
  res = res.replace(/_\{([0-9]+)\}/g, (_, digits) => toSub(digits));
  res = res.replace(/\b(SpO|PaO|PaCO|SaO|FiO|EtCO|HCO|CO|SO|NO|NH|CH|O|H|N|B|T|IL|Ig|CD|HbA|V|D)_([0-9]{1,2})\b/g, (_, sym, digits) => `${sym}${toSub(digits)}`);

  // 9. Nettoyage des antislashs orphelins résiduels devant des commandes LaTeX (2+ lettres pour ne pas altérer \n/\t)
  res = res.replace(/\\([a-zA-Z]{2,})/g, '$1');

  // 10. Espacements propres (préserve les retours à la ligne et la ponctuation française)
  res = res.replace(/[ \t]{2,}/g, ' ');
  res = res.replace(/[ \t]+([,.])/g, '$1');

  return res.trim();
}

const MAX_CLIENT_PROMPT_CHARS = 100000;
const MAX_CLIENT_SYSTEM_CHARS = 65000;
const MAX_CHAT_HISTORY_CHARS = 24000;

function trimChatHistory(history = [], maxChars = MAX_CHAT_HISTORY_CHARS) {
  if (!Array.isArray(history) || history.length === 0) return '';
  const formatted = [];
  let totalLen = 0;
  for (let i = history.length - 1; i >= 0; i--) {
    const m = history[i];
    if (!m || !m.text) continue;
    const line = `${m.role === 'user' ? 'Étudiant' : 'Tuteur IA'} : ${String(m.text).trim()}`;
    if (totalLen + line.length > maxChars && formatted.length > 0) break;
    formatted.unshift(line);
    totalLen += line.length + 2;
  }
  return formatted.join('\n\n');
}

function clampClientText(text, maxChars) {
  const s = String(text || '');
  if (s.length <= maxChars) return s;
  return `${s.slice(0, maxChars)}\n[... contexte tronqué ...]`;
}

function createTypedAiError(code, message, retryable = false) {
  const err = new Error(message);
  err.code = code;
  err.retryable = Boolean(retryable);
  return err;
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class GeminiService {
  constructor() {
    purgeLegacyAiStorage();
    this.allowedModels = MODEL_CASCADE.filter((m) => m.toLowerCase().includes('flash'));
    this.activeModel = this.allowedModels[0] || 'gemini-3-flash-preview';
    this.lastSuccessfulModel = null;
    this.lastLatencyMs = null;
    this.lastErrorDiagnostic = '';
    this.callLogs = [];
    this._inflightRequests = new Map();
    this._responseCache = new Map();
  }

  _buildClientCacheKey(prompt, systemInstruction, maxTokens, options = {}) {
    const mime = options?.responseMimeType || '';
    const skipClean = options?.skipLatexClean ? '1' : '0';
    return `${mime}|${skipClean}|${maxTokens}|${String(systemInstruction || '').length}:${String(systemInstruction || '').slice(0, 80)}|${String(prompt || '')}`;
  }

  clearClientCache() {
    this._responseCache.clear();
  }

  _resolveAiEndpoint() {
    try {
      if (typeof window !== 'undefined' && window.location && typeof window.location.hostname === 'string') {
        const host = window.location.hostname.toLowerCase();
        const protocol = String(window.location.protocol || '').toLowerCase();
        // Same-origin sur déploiements Vercel et sur le serveur local dev (server.cjs)
        if (host.endsWith('.vercel.app')) {
          return `${window.location.origin}/api/ai`;
        }
        if ((host === 'localhost' || host === '127.0.0.1') && (protocol === 'http:' || protocol === 'https:')) {
          // Capacitor Android WebView utilise https://localhost sans serveur local /api/ai
          const isCapacitorNative = Boolean(
            window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform()
          );
          if (!isCapacitorNative && window.location.port) {
            return `${window.location.origin}/api/ai`;
          }
        }
      }
    } catch (_) {}
    return DEFAULT_AI_ENDPOINT;
  }

  _isOffline() {
    try {
      return typeof navigator !== 'undefined' && navigator.onLine === false;
    } catch {
      return false;
    }
  }

  async _getAuthHeaders() {
    const headers = { 'X-Pedia-Client': 'pedia-drill-app' };
    try {
      const fb = (typeof window !== 'undefined') ? window.firebase : null;
      const user = fb && typeof fb.auth === 'function' ? fb.auth().currentUser : null;
      if (user && typeof user.getIdToken === 'function') {
        const token = await user.getIdToken();
        if (token) {
          headers.Authorization = `Bearer ${token}`;
        }
      }
    } catch (_) {
      // Fallback safely without token; server will enforce auth and client falls back locally.
    }
    return headers;
  }

  /**
   * Sonde légère GET /api/ai (statut serveur, modèle actif, disponibilité)
   */
  async checkServiceHealth() {
    if (this._isOffline()) {
      return {
        ok: false,
        status: 'offline',
        detail: 'Appareil hors-ligne — connexion Internet requise.'
      };
    }

    const endpoint = this._resolveAiEndpoint();
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 8000) : null;

    try {
      const authHeaders = await this._getAuthHeaders();
      const response = await fetch(endpoint, {
        method: 'GET',
        headers: authHeaders,
        signal: controller ? controller.signal : undefined
      });
      if (!response.ok) {
        return {
          ok: false,
          status: 'unavailable',
          detail: `Service IA indisponible (HTTP ${response.status}).`
        };
      }
      const data = await response.json().catch(() => ({}));
      const isReady = data && data.status === 'ready';
      const needsAuth = Boolean(data && data.authRequired && data.authorized !== true);
      return {
        ok: Boolean(isReady && !needsAuth),
        status: isReady ? (needsAuth ? 'auth_required' : 'ready') : (data?.status || 'unconfigured'),
        authorized: Boolean(data?.authorized),
        keyCount: Number(data?.keyCount) || 0,
        healthyKeyCount: Number(data?.healthyKeyCount) || 0,
        activeModel: data?.activeModel || this.lastSuccessfulModel || this.activeModel,
        models: Array.isArray(data?.models) ? data.models : [...this.allowedModels],
        detail: !isReady
          ? 'Service IA temporairement non configuré sur le serveur.'
          : (needsAuth
            ? 'Connectez-vous avec votre compte Google principal autorisé pour activer l’IA.'
            : `Service Cloud actif (${data?.activeModel || this.activeModel})`)
      };
    } catch (err) {
      return {
        ok: false,
        status: this._isOffline() ? 'offline' : 'unavailable',
        detail: summarizeGeminiError(err)
      };
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }
  }

  /**
   * Test de diagnostic bout-en-bout en 1 clic depuis Paramètres
   */
  async testConnection() {
    const t0 = Date.now();
    try {
      const res = await this.callWithFallback('Réponds uniquement : OK', '', 24, {
        skipLatexClean: true,
        skipCache: true,
        retryDelayMs: 300
      });
      const latencyMs = Date.now() - t0;
      this.lastLatencyMs = latencyMs;
      return {
        ok: true,
        model: res.modelUsed,
        latencyMs,
        detail: `Service IA opérationnel (${res.modelUsed} en ${latencyMs} ms)`
      };
    } catch (err) {
      const latencyMs = Date.now() - t0;
      return {
        ok: false,
        model: null,
        latencyMs,
        code: err?.code || 'AI_UNAVAILABLE',
        detail: summarizeGeminiError(err)
      };
    }
  }

  async _performProxyRequest(prompt, systemInstruction, maxTokens, options = {}) {
    if (this._isOffline()) {
      throw createTypedAiError('AI_OFFLINE', 'AI_OFFLINE: Connexion Internet requise.', false);
    }

    const endpoint = this._resolveAiEndpoint();
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timeoutMs = maxTokens >= 2000 ? 26000 : 18000;
    const timeoutId = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;

    try {
      const authHeaders = await this._getAuthHeaders();
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders
        },
        body: JSON.stringify({
          prompt: clampClientText(prompt, MAX_CLIENT_PROMPT_CHARS),
          systemInstruction: systemInstruction ? clampClientText(systemInstruction, MAX_CLIENT_SYSTEM_CHARS) : '',
          maxTokens,
          responseMimeType: options && options.responseMimeType ? options.responseMimeType : undefined,
          preferredModel: this.lastSuccessfulModel || this.activeModel
        }),
        signal: controller ? controller.signal : undefined
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        const rawCode = String(errData?.error || '');
        const msg = String(errData?.message || response.statusText || 'Service IA indisponible');

        let typedCode = 'AI_UNAVAILABLE';
        let retryable = response.status === 502 || response.status === 503 || response.status === 504;

        if (rawCode === 'AI_AUTH_REQUIRED' || response.status === 401) {
          typedCode = 'AI_AUTH_REQUIRED';
          retryable = false;
        } else if (rawCode === 'AI_FORBIDDEN_ACCOUNT' || response.status === 403) {
          typedCode = 'AI_FORBIDDEN_ACCOUNT';
          retryable = false;
        } else if (rawCode === 'AI_NOT_CONFIGURED' || rawCode === 'PROXY_NOT_CONFIGURED') {
          typedCode = 'AI_NOT_CONFIGURED';
          retryable = false;
        } else if (rawCode === 'AI_UPSTREAM_AUTH') {
          typedCode = 'AI_UPSTREAM_AUTH';
          retryable = false;
        } else if (rawCode === 'AI_RATE_LIMITED' || response.status === 429) {
          typedCode = 'AI_RATE_LIMITED';
          retryable = true;
        } else if (response.status >= 400 && response.status < 500) {
          typedCode = 'AI_BAD_REQUEST';
          retryable = false;
        }

        throw createTypedAiError(typedCode, `${typedCode}: ${msg}`, retryable);
      }

      const data = await response.json();
      if (!data || typeof data.text !== 'string' || !data.text.trim()) {
        throw createTypedAiError('AI_UNAVAILABLE', 'AI_UNAVAILABLE: Réponse vide du serveur IA.', true);
      }

      const rawText = data.text.trim();
      const modelUsed = data.modelUsed || this.activeModel || 'gemini-3-flash-preview';
      this.lastSuccessfulModel = modelUsed;
      this.activeModel = modelUsed;
      this.lastErrorDiagnostic = '';
      if (Number.isFinite(Number(data.latencyMs))) {
        this.lastLatencyMs = Number(data.latencyMs);
      }

      this.callLogs.push({ model: modelUsed, success: true, timestamp: Date.now() });
      if (this.callLogs.length > 100) {
        this.callLogs.splice(0, this.callLogs.length - 100);
      }

      return {
        text: (options && options.skipLatexClean) ? rawText : cleanLatexMath(rawText),
        modelUsed
      };
    } catch (err) {
      if (err && err.code) throw err;
      if (err && err.name === 'AbortError') {
        throw createTypedAiError('AI_UNAVAILABLE', 'Délai réseau dépassé (timeout).', true);
      }
      if (err && err.name === 'TypeError') {
        throw createTypedAiError('AI_OFFLINE', 'AI_OFFLINE: Connexion Internet requise.', false);
      }
      throw createTypedAiError('AI_UNAVAILABLE', String(err?.message || 'Service IA indisponible.'), true);
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }
  }

  /**
   * Exécution unique via /api/ai avec déduplication Singleflight, cache L1 (10 min)
   * et 1 retry automatique silencieux (800 ms) sur erreur transitoire.
   */
  async callWithFallback(prompt, systemInstruction = '', maxTokens = 2048, options = {}) {
    const useCache = !options?.skipCache;
    const cacheKey = this._buildClientCacheKey(prompt, systemInstruction, maxTokens, options);

    if (useCache) {
      const cached = this._responseCache.get(cacheKey);
      if (cached && Date.now() < cached.expiresAt) {
        return { text: cached.text, modelUsed: cached.modelUsed, cached: true };
      }
      if (cached) this._responseCache.delete(cacheKey);
    }

    if (this._inflightRequests.has(cacheKey)) {
      return this._inflightRequests.get(cacheKey);
    }

    const retryDelayMs = Number.isFinite(options?.retryDelayMs) ? options.retryDelayMs : AI_RETRY_DELAY_MS;
    const maxAttempts = options?.disableRetry ? 1 : 2;

    const runPromise = (async () => {
      let lastErr = null;
      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
          const result = await this._performProxyRequest(prompt, systemInstruction, maxTokens, options);
          if (useCache && result && result.text) {
            if (this._responseCache.size >= 50) {
              const oldest = this._responseCache.keys().next().value;
              if (oldest !== undefined) this._responseCache.delete(oldest);
            }
            this._responseCache.set(cacheKey, {
              text: result.text,
              modelUsed: result.modelUsed,
              expiresAt: Date.now() + 10 * 60 * 1000
            });
          }
          return result;
        } catch (err) {
          lastErr = err;
          const canRetry = attempt < maxAttempts && Boolean(err?.retryable) && !this._isOffline();
          if (canRetry) {
            await delay(retryDelayMs);
            continue;
          }
          break;
        }
      }

      this.lastErrorDiagnostic = summarizeGeminiError(lastErr);
      this.callLogs.push({ model: this.activeModel, success: false, error: lastErr?.code || 'ERR', timestamp: Date.now() });
      if (this.callLogs.length > 100) {
        this.callLogs.splice(0, this.callLogs.length - 100);
      }
      throw lastErr;
    })();

    this._inflightRequests.set(cacheKey, runPromise);
    try {
      return await runPromise;
    } finally {
      this._inflightRequests.delete(cacheKey);
    }
  }

  /**
   * Evaluate CROQ free text answer against standard official answer
   * Must return score (0-100), isValid (>= 75%), feedback, reasoningNote, modelUsed
   */
  async evaluateCroq(questionText, clinicalCase, expectedAnswer, userAnswer, question = null) {
    const ctx = resolveAiModuleContext(question);
    const systemPrompt = `Tu es un professeur expert en ${ctx.specialtyTitle} et jury de concours de résidanat et de 5ème année de médecine.
Ta mission est d'évaluer la réponse d'un étudiant à une question ouverte (CROQ / QROC) médicale par rapport à la réponse type attendue.
Critères d'évaluation :
- Sois rigoureux sur le plan sémantique et médical (synonymes médicaux, acronymes reconnus, termes équivalents doivent être acceptés).
- Attribue une note de 0 à 100%.
- Si le score est >= 75%, la réponse est considérée comme juste.
- Fournis une analyse détaillée et complète sans abréger.
- N'utilise JAMAIS de syntaxe ou balises LaTeX (interdit : \\text{}, \\mathbf{}, \\times, etc.) dans tes explications, feedback ou reasoningNote.
- Réponds STRICTEMENT au format JSON valide suivant, sans aucun markdown ni texte avant ou après :
{
  "score": 85,
  "isValid": true,
  "feedback": "Analyse exhaustive de la réponse : éléments clés validés, oublis et précisions cliniques requises.",
  "reasoningNote": "Conseil méthodologique et réflexe clinique complet pour retenir ce point."
}`;

    const userPrompt = `CONTEXTE CLINIQUE : ${clinicalCase || 'Aucun'}
QUESTION CROQ : ${questionText}
RÉPONSE MODÈLE OFFICIELLE : ${expectedAnswer}
RÉPONSE DONNÉE PAR L'ÉTUDIANT : ${userAnswer}

Évalue la réponse de l'étudiant et retourne UNIQUEMENT l'objet JSON complet.`;

    try {
      const result = await this.callWithFallback(userPrompt, systemPrompt, 1024, {
        responseMimeType: 'application/json',
        skipLatexClean: true
      });
      let cleaned = result.text.replace(/```json/gi, '').replace(/```/g, '').trim();
      if (!cleaned.startsWith('{')) {
        const firstBrace = cleaned.indexOf('{');
        const lastBrace = cleaned.lastIndexOf('}');
        if (firstBrace !== -1 && lastBrace > firstBrace) {
          cleaned = cleaned.slice(firstBrace, lastBrace + 1);
        }
      }
      const parsed = JSON.parse(cleaned);
      const score = Math.max(0, Math.min(100, Math.round(Number(parsed.score) || 0)));
      return {
        score,
        isValid: score >= 75,
        feedback: cleanLatexMath(parsed.feedback || (score >= 75 ? 'Réponse conforme aux critères attendus.' : 'Réponse incomplète ou imprécise.')),
        reasoningNote: cleanLatexMath(parsed.reasoningNote || 'Raisonnement clinique analysé.'),
        modelUsed: result.modelUsed
      };
    } catch (err) {
      console.warn('AI CROQ evaluation failed, fallback to local semantic evaluation:', err);
      return this.localEvaluateCroq(expectedAnswer, userAnswer);
    }
  }

  /**
   * Offline / Local semantic matcher for CROQ when offline or service unavailable
   * Uses whole-word and prefix-stem matching (preventing short substring false positives)
   */
  localEvaluateCroq(expectedAnswer, userAnswer) {
    if (!userAnswer || !userAnswer.trim()) {
      return {
        score: 0,
        isValid: false,
        feedback: 'Aucune réponse saisie.',
        reasoningNote: 'Prenez le temps de formuler les mots-clés essentiels.',
        modelUsed: 'Moteur sémantique local'
      };
    }

    const stopWords = new Set([
      'les', 'des', 'une', 'dans', 'pour', 'avec', 'sans', 'par', 'sur', 'est',
      'sont', 'que', 'qui', 'aux', 'elle', 'ils', 'mais', 'plus', 'tres', 'tout',
      'tous', 'chez', 'peut', 'etre', 'avoir', 'faire', 'comme', 'cette', 'dont',
      'aussi', 'entre', 'vers', 'sous', 'donc', 'alors', 'ainsi'
    ]);

    const tokenize = (s) => (s || '')
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 2 && !stopWords.has(w));

    const wordsMatch = (expectedWord, userWord) => {
      if (expectedWord === userWord) return true;
      const stripInflection = (w) => w.replace(/(es|s|x|e)$/, '');
      if (expectedWord.length >= 4 && userWord.length >= 4 && stripInflection(expectedWord) === stripInflection(userWord)) {
        return true;
      }
      const minLen = Math.min(expectedWord.length, userWord.length);
      const maxLen = Math.max(expectedWord.length, userWord.length);
      if (minLen >= 5 && (minLen / maxLen) >= 0.65) {
        const stemLen = Math.max(4, Math.floor(minLen * 0.75));
        return expectedWord.slice(0, stemLen) === userWord.slice(0, stemLen);
      }
      return false;
    };

    const expWords = tokenize(expectedAnswer);
    const userWords = tokenize(userAnswer);

    if (expWords.length === 0) {
      return { score: 100, isValid: true, feedback: 'Réponse validée.', reasoningNote: 'OK', modelUsed: 'Local' };
    }

    const expSet = new Set(expWords);
    let matched = 0;
    for (const w of expSet) {
      if (userWords.some((uw) => wordsMatch(w, uw))) {
        matched++;
      }
    }

    const ratio = matched / expSet.size;
    const score = Math.round(ratio * 100);
    return {
      score,
      isValid: score >= 75,
      feedback: `Évaluation locale hors-ligne : ${matched}/${expSet.size} concepts clés retrouvés.`,
      reasoningNote: 'Vérifiez la concordance avec les termes précis de la réponse officielle.',
      modelUsed: 'Moteur Local Hors-Ligne'
    };
  }

  /**
   * Generate complete, exhaustive clinical reasoning note for mistake or review
   */
  async generateReasoningNote(question, selectedLetters, isCroq = false, studentCroq = '', clinicalCaseContext = null) {
    const correctOptions = (question.options || []).filter((o) => o.is_correct);
    const correctLetters = correctOptions.map((o) => o.letter).join(', ');
    const allOptionsText = (question.options || []).map((o) => `${o.letter}) ${o.text}`).join('\n');

    let clinicalPromptSection = '';
    if (clinicalCaseContext && clinicalCaseContext.isClinicalCase) {
      clinicalPromptSection = `
DOSSIER CLINIQUE COMPLET (Cas Clinique ${clinicalCaseContext.casePrefix || ''} - Question ${clinicalCaseContext.currentNum}/${clinicalCaseContext.totalCount}) :
VIGNETTE CLINIQUE :
"${clinicalCaseContext.caseStatement}"

DÉROULEMENT CHRONOLOGIQUE DU CAS DEPUIS LA QUESTION 1 JUSQU'À CETTE QUESTION (${clinicalCaseContext.currentNum}/${clinicalCaseContext.totalCount}) :
${clinicalCaseContext.chronologySummary}
`;
    }

    const ctx = resolveAiModuleContext(question);
    const specialtyTitle = ctx.specialtyTitle;
    const moduleName = ctx.moduleName;
    const defaultChapter = ctx.defaultChapter;
    const populationContext = ctx.populationContext;

    const systemPrompt = `Tu es un Professeur de ${specialtyTitle} et jury de concours de résidanat en médecine.
L'étudiant s'entraîne sur un QCM/CROQ et a besoin d'une explication CLINIQUE COMPLÈTE, PARFAITEMENT STRUCTURÉE et PERCUTANTE.
Va directement au but avec un style médical soigné, rigoureux et précis (mots-clés en gras, listes à puces pour une lecture rapide).
IMPORTANT : Rédige DIRECTEMENT l'analyse médicale sans aucune formule de politesse, salutation ou phrase d'introduction (commence immédiatement par la section 1).
La réponse doit être TOTALE et NE DOIT JAMAIS ÊTRE COUPÉE.
${clinicalPromptSection ? "Prends impérativement en compte l'histoire clinique évolutive et les décisions prises lors des questions précédentes du cas pour éclairer cette étape." : ''}
Structure OBLIGATOIREMENT ton retour selon ces 4 sections détaillées :

1. 🎯 PIÈGE CLINIQUE & ANALYSE DE L'ERREUR :
Explique précisément pourquoi la réponse cochée par l'étudiant est fausse, le piège classique posé dans l'énoncé et la confusion fréquente en ${moduleName.toLowerCase()}.

2. 📋 JUSTIFICATION PROPOSITION PAR PROPOSITION (EXHAUSTIVE & COMPLÈTE) :
Passe impérativement en revue TOUTES les propositions (A, B, C, D, E le cas échéant) SANS AUCUNE EXCEPTION NI OUBLI.
Pour CHAQUE proposition (A, B, C, D, E), donne la lettre, l'énoncé de la proposition et justifie rigoureusement pourquoi elle est VRAIE ou FAUSSE sur les plans sémiologique, physiopathologique ou thérapeutique. Chaque proposition doit avoir sa justification détaillée et complète jusqu'au bout.

3. 🩺 DÉMARCHE DE RAISONNEMENT & CONDUITE CLINIQUE :
Détaille la démarche diagnostique et thérapeutique pas-à-pas : quel est le maître-symptôme, quelles données (${populationContext}) orientent immédiatement, et comment éliminer les diagnostics différentiels.

4. 💡 RÈGLE D'OR & MÉMO CONCOURS :
Formule une règle mémo claire, percutante et mémorisable pour ne plus jamais hésiter sur ce dossier au concours.

RÈGLE DE FORMATAGE (ne pas inclure dans la réponse) :
- INTERDICTION TOTALE d'utiliser la syntaxe ou des balises LaTeX (strictement interdit : \\text{}, \\mathbf{}, \\times, \\frac{}, etc.).
- Écris TOUJOURS les calculs, posologies, poids et unités en texte français clair et direct (exemples : "14 g/dl", "3 kg", "×", "/").

Rédige en français médical soigné, rigoureux, direct et complet. Ne coupe aucune phrase, ne saute aucune étape.`;

    const userPrompt = `MODULE : ${moduleName} - ${question.chapterTitle || defaultChapter}
QUESTION : ${question.question || question.statement}
${clinicalPromptSection ? clinicalPromptSection : (question.clinical_case ? `CAS CLINIQUE COMPLET : ${question.clinical_case}\n` : '')}
PROPOSITIONS PROPOSÉES :
${allOptionsText || 'Question ouverte (CROQ)'}

RÉPONSE(S) OFFICIELLEMENT CORRECTE(S) : ${correctLetters || question.croq_answer}
RÉPONSE SÉLECTIONNÉE PAR L'ÉTUDIANT : ${isCroq ? studentCroq : (selectedLetters.join(', ') || 'Aucune')}
EXPLICATION OFFICIELLE DISPONIBLE DANS LA BASE : ${question.explanation || 'Aucune explication fournie dans la base.'}

Rédige l'explication clinique complète et approfondie sans aucune coupure. ${clinicalPromptSection ? "Prends impérativement en compte l'histoire clinique et l'évolution depuis la question 1 pour éclairer cette étape." : ''} À l'étape 2, justifie impérativement et de façon complète chaque proposition une par une.`;

    try {
      const result = await this.callWithFallback(userPrompt, systemPrompt, 2500);
      return {
        note: cleanLatexMath(result.text),
        modelUsed: result.modelUsed
      };
    } catch (err) {
      console.warn('Reasoning note generation failed, fallback to structured official explanation:', err);
      const diag = this.lastErrorDiagnostic || summarizeGeminiError(err);
      const chosenStr = isCroq ? studentCroq : (selectedLetters.join(', ') || 'Aucune');
      const expStr = question.explanation ? question.explanation.trim() : `Se référer aux critères diagnostiques officiels de ${moduleName.toLowerCase()}.`;
      const corrStr = correctLetters || question.croq_answer || 'Réponse officielle';

      let localNote = `> ⚠️ **Service IA :** ${diag}\n\n`;
      localNote += `### 1. 🎯 PIÈGE CLINIQUE & ANALYSE DE L'ERREUR :\n`;
      localNote += `* **Votre sélection :** ${chosenStr}\n`;
      localNote += `* **Réponse attendue :** ${corrStr}\n`;
      localNote += `* **Analyse & Piège :** ${expStr}\n\n`;

      localNote += `### 2. 📋 JUSTIFICATION PROPOSITION PAR PROPOSITION :\n`;
      if (question.options && question.options.length > 0) {
        question.options.forEach((o) => {
          const status = o.is_correct ? 'VRAIE' : 'FAUSSE';
          localNote += `* **${o.letter}) ${o.text}** : **${status}**\n`;
        });
      } else {
        localNote += `* **Réponse type attendue :** ${question.croq_answer || expStr}\n`;
      }
      localNote += `\n`;

      localNote += `### 3. 🩺 DÉMARCHE DE RAISONNEMENT & CONDUITE CLINIQUE :\n`;
      localNote += `* **Thème clé :** *${question.chapterTitle || defaultChapter}*\n`;
      if (question.clinical_case) {
        localNote += `* **Contexte clinique :** ${question.clinical_case.slice(0, 180)}...\n`;
      }
      localNote += `* **Conduite pratique :** Toujours hiérarchiser les signes de gravité vitale avant tout examen invasif ou traitement d'épreuve.\n\n`;

      const corrInline = String(corrStr || '').replace(/\s*\r?\n\s*/g, ' ; ').trim();
      localNote += `### 4. 💡 RÈGLE D'OR & MÉMO CONCOURS :\n`;
      localNote += `> **Règle d'or :** En ${moduleName.toLowerCase()} (*${question.chapterTitle || moduleName}*), toujours retenir la notion clé : **${corrInline}** (conforme aux recommandations et consensus officiels).`;

      return {
        note: cleanLatexMath(localNote),
        modelUsed: 'Synthèse Clinique Locale (Hors-Ligne)',
        isFallback: true,
        diagnostic: diag
      };
    }
  }

  /**
   * Generate a consolidated clinical case synthesis note (Flash models)
   */
  async generateClinicalCaseSynthesisNote(clinicalCaseText, subQuestions = [], results = [], chapterTitle = null) {
    const ctx = resolveAiModuleContext(subQuestions && subQuestions[0] ? subQuestions[0] : null);
    const effectiveChapterTitle = chapterTitle || ctx.moduleName;
    let questionsBreakdown = '';
    subQuestions.forEach((sq, idx) => {
      const res = results[idx] || {};
      const statusIcon = res.isCorrect ? '✅ JUSTE' : '❌ FAUX';
      const userAns = res.userAnswer || 'Aucune';
      const correctAns = res.correctAnswer || sq.croq_answer || 'N/A';
      questionsBreakdown += `Question ${idx + 1} (${statusIcon}) :\n`;
      questionsBreakdown += `- Énoncé : ${sq.question || sq.statement || ''}\n`;
      questionsBreakdown += `- Réponse étudiant : ${userAns}\n`;
      questionsBreakdown += `- Réponse attendue : ${correctAns}\n`;
      if (sq.explanation) questionsBreakdown += `- Explication base : ${sq.explanation}\n`;
      questionsBreakdown += `\n`;
    });

    const failedQuestions = results.filter((r) => !r.isCorrect);

    const systemPrompt = `Tu es un Professeur de ${ctx.specialtyTitle} et membre du jury du concours de résidanat.
L'étudiant vient de résoudre l'intégralité d'un dossier de Cas Clinique et a commis des erreurs.
Tu dois rédiger UNE SEULE NOTE DE SYNTHÈSE CLINIQUE CONSOLIDÉE, claire, percutante et haut rendement concours.
Va droit au but avec un style médical soigné, rigoureux et précis (mots-clés en gras, listes à puces).
IMPORTANT : Rédige DIRECTEMENT la synthèse sans aucune formule de politesse, salutation ou phrase d'introduction (commence immédiatement par la section 1).
La réponse doit être TOTALE et NE DOIT JAMAIS ÊTRE COUPÉE.
Structure OBLIGATOIREMENT ton retour selon ces 4 sections détaillées :

1. 🎯 SYNTHÈSE DU CAS CLINIQUE & ERREURS COMMISES :
Résume la présentation clinique du patient (âge, symptômes cardinaux, terrain) et explique synthétiquement où se situaient les pièges majeurs ayant conduit aux fautes.

2. 📋 ANALYSE POINT PAR POINT DES QUESTIONS ÉCHOUÉES :
Pour chaque question ratée par l'étudiant, analyse précisément la confusion médicale commise, pourquoi son choix était erroné et la justification formelle de la réponse attendue.

3. 🩺 DÉMARCHE DIAGNOSTIQUE & STRATÉGIE THÉRAPEUTIQUE DU CAS :
Détaille la conduite clinique pas-à-pas : arbre décisionnel, examens de première intention vs contre-indiqués, hiérarchie de la prise en charge (urgences vitales d'abord).

4. 💡 RÈGLE D'OR CONCOURS & MÉMO DU CAS :
Formule une règle mémo percutante pour ne plus jamais se faire piéger sur ce type de cas clinique au concours.

RÈGLE DE FORMATAGE (ne pas inclure dans la réponse) :
- INTERDICTION TOTALE d'utiliser la syntaxe LaTeX (\\text, \\mathbf, \\frac, \\times...).
- Écris tout en français médical clair ("12 g/dl", "5 mg/kg", "×", "/").`;

    const userPrompt = `MODULE : ${ctx.moduleName} - ${effectiveChapterTitle}
ÉNONCÉ DU CAS CLINIQUE :
${clinicalCaseText}

BILAN DES SOUS-QUESTIONS (${failedQuestions.length} faute(s) sur ${subQuestions.length} questions) :
${questionsBreakdown}

Rédige la note de synthèse clinique complète consolidée.`;

    try {
      const result = await this.callWithFallback(userPrompt, systemPrompt, 2500);
      return {
        note: cleanLatexMath(result.text),
        modelUsed: result.modelUsed
      };
    } catch (err) {
      console.warn('Clinical case synthesis note generation failed, fallback to local summary:', err);
      const diag = this.lastErrorDiagnostic || summarizeGeminiError(err);
      let localNote = `> ⚠️ **Service IA :** ${diag}\n\n`;
      localNote += `### 1. 🎯 SYNTHÈSE DU CAS CLINIQUE & ERREURS COMMISES :\n`;
      localNote += `* **Cas Clinique :** ${clinicalCaseText.slice(0, 220)}...\n`;
      localNote += `* **Bilan global :** ${failedQuestions.length} erreur(s) sur ${subQuestions.length} sous-questions.\n\n`;

      localNote += `### 2. 📋 ANALYSE DES QUESTIONS ÉCHOUÉES :\n`;
      subQuestions.forEach((sq, idx) => {
        const res = results[idx] || {};
        if (!res.isCorrect) {
          localNote += `* **Question ${idx + 1} :** Réponse donnée : *${res.userAnswer || 'Vide'}* | Réponse attendue : **${res.correctAnswer || sq.croq_answer || 'N/A'}**\n`;
          if (sq.explanation) localNote += `  ↳ *Justification :* ${sq.explanation.trim()}\n`;
        }
      });
      localNote += `\n`;

      localNote += `### 3. 🩺 DÉMARCHE DE RAISONNEMENT GLOBALE :\n`;
      localNote += `* **Cours associé :** *${effectiveChapterTitle}*\n`;
      localNote += `* **Priorité clinique :** Dans les cas cliniques à questions liées, toujours analyser le tableau dans sa globalité sans se précipiter sur un diagnostic hâtif.\n\n`;

      localNote += `### 4. 💡 RÈGLE D'OR CONCOURS :\n`;
      localNote += `> **Mémo :** En présence d'un cas clinique progressif, chaque sous-question s'appuie sur la cohérence physiopathologique des précédentes.`;

      return {
        note: cleanLatexMath(localNote),
        modelUsed: 'Synthèse Clinique Locale (Hors-Ligne)',
        isFallback: true,
        diagnostic: diag
      };
    }
  }

  /**
   * Question-in-context AI chat tutor
   */
  async askAboutQuestion(question, conversationHistory = [], userMessage, clinicalCaseContext = null) {
    if (!question) {
      return {
        text: "Aucune question active n'est actuellement chargée dans l'Arène.",
        modelUsed: 'Tuteur Local'
      };
    }

    const correctOptions = (question.options || []).filter((o) => o.is_correct);
    const correctLetters = correctOptions.map((o) => o.letter).join(', ');
    const allOptionsText = (question.options || []).map((o) => `${o.letter}) ${o.text}`).join('\n');

    let clinicalSection = '';
    if (clinicalCaseContext && clinicalCaseContext.isClinicalCase) {
      clinicalSection = `
================================================================================
DOSSIER CLINIQUE COMPLET (Cas Clinique ${clinicalCaseContext.casePrefix || ''} - Progression : Question ${clinicalCaseContext.currentNum}/${clinicalCaseContext.totalCount})
================================================================================
VIGNETTE CLINIQUE INITIALE DU CAS :
"${clinicalCaseContext.caseStatement}"

HISTORIQUE & ÉVOLUTION DU CAS DEPUIS LA QUESTION 1 JUSQU'À LA QUESTION ACTUELLE (${clinicalCaseContext.currentNum}/${clinicalCaseContext.totalCount}) :
${clinicalCaseContext.chronologySummary}
================================================================================
`;
    }

    const ctx = resolveAiModuleContext(question);
    const systemInstruction = `Tu es le ${ctx.tutorTitle} de PédiaDrill, professeur universitaire et chef de clinique en ${ctx.specialtyTitle}.
L'étudiant s'entraîne sur un QCM/CROQ précis et te pose une question directe pour mieux comprendre.
Tu as le contexte médical complet sous les yeux :
- Module : ${ctx.moduleName} (${question.chapterTitle || ctx.defaultChapter})
- Énoncé de la question active : "${question.question || question.statement || ''}"
${clinicalSection ? clinicalSection : (question.clinical_case ? `- Cas clinique : "${question.clinical_case}"\n` : '')}
${allOptionsText ? `- Propositions de la question active :\n${allOptionsText}\n` : '- Type : Question ouverte (CROQ)\n'}
- Bonne(s) réponse(s) officielle(s) de la question active : ${correctLetters || question.croq_answer || 'Non précisé'}
${question.explanation ? `- Explication officielle de la question active : "${question.explanation}"\n` : ''}

Consignes strictes (style sec et direct) :
1. ZÉRO phrase de politesse, ZÉRO salutation, ZÉRO introduction ("Bonjour", "Excellente question", "Voici...") et ZÉRO conclusion ("Bon courage", "N'hésite pas..."). Commence immédiatement par la réponse médicale brute.
2. Réponds en français médical rigoureux, ultra-concis et factuel : privilégie 3 à 6 puces courtes avec mots-clés en gras. Pas de bavardage ni de paraphrase de l'énoncé.
3. Si un DOSSIER CLINIQUE COMPLET est fourni ci-dessus, appuie-toi sur l'évolution chronologique depuis la question 1 pour éclairer la question ${clinicalCaseContext ? clinicalCaseContext.currentNum : 'en cours'}.
4. Justifie brièvement (physiopathologie, sémiologie ou thérapeutique) et signale le piège concours en 1 ligne si pertinent.
5. RÈGLE STRICTE SUR LES CALCULS, DOSES ET FORMULES :
- INTERDICTION TOTALE d'utiliser la syntaxe ou des balises LaTeX (strictement interdit : \\text{}, \\mathbf{}, \\times, \\frac{}, \\cdot, etc.).
- Écris TOUJOURS les calculs, posologies, poids et unités en texte français clair et direct (exemples : "14 g/dl", "Poids = 3 kg", "×", "/").`;

    let promptWithContext = '';
    if (!conversationHistory || conversationHistory.length === 0) {
      promptWithContext = `Voici ma question sur ce QCM : "${userMessage}"`;
    } else {
      const historyStr = trimChatHistory(conversationHistory, MAX_CHAT_HISTORY_CHARS);
      promptWithContext = historyStr
        ? `Historique de la discussion :\n${historyStr}\n\nNouvelle question de l'étudiant : "${userMessage}"`
        : `Voici ma question sur ce QCM : "${userMessage}"`;
    }

    try {
      const result = await this.callWithFallback(promptWithContext, systemInstruction, 1024);
      return {
        text: cleanLatexMath(result.text),
        modelUsed: result.modelUsed
      };
    } catch (err) {
      console.warn('askAboutQuestion failed:', err);
      const diag = this.lastErrorDiagnostic || summarizeGeminiError(err);
      const corrStr = correctLetters || question.croq_answer || 'Réponse officielle';
      return {
        text: cleanLatexMath(`⚠️ **Connexion IA impossible** : ${diag}\n\n*Rappel hors-ligne de la base pour ce QCM :*\n- **Bonne réponse :** **${corrStr}**\n- **Explication :** ${question.explanation || 'Consultez le cours de référence.'}`),
        modelUsed: 'Secours Local Hors-Ligne',
        isFallback: true,
        diagnostic: diag
      };
    }
  }

  /**
   * Translate arbitrary highlighted medical text via AI server proxy
   */
  async translateWithGemini(text, targetLang = 'ar', question = null) {
    const cleanText = String(text || '').trim();
    if (!cleanText) {
      throw new Error('Aucun texte à traduire.');
    }

    const langNames = {
      ar: 'arabe (العربية)',
      en: 'anglais',
      fr: 'français',
      de: 'allemand'
    };
    const langLabel = langNames[String(targetLang || 'ar').toLowerCase()] || 'arabe (العربية)';
    const ctx = resolveAiModuleContext(question);

    const systemInstruction = `Tu es un traducteur médical expert en ${ctx.specialtyTitle}.
Traduis fidèlement le texte fourni vers la langue : ${langLabel}.
Règles strictes :
- Conserve l'exactitude terminologique médicale (et développe entre parenthèses les sigles médicaux si utile à la compréhension).
- Retourne UNIQUEMENT la traduction directe, sans introduction ni formule de politesse.
- N'utilise aucune balise LaTeX.`;

    const prompt = `Texte médical à traduire en ${langLabel} :\n"""\n${cleanText}\n"""`;
    const result = await this.callWithFallback(prompt, systemInstruction, 1500);
    return {
      translatedText: cleanLatexMath(result.text).trim(),
      targetLang: String(targetLang || 'ar').toLowerCase(),
      modelUsed: result.modelUsed,
      provider: 'gemini'
    };
  }

  /**
   * Explain a highlighted medical term, abbreviation or phrase concisely
   */
  async explainMedicalTerm(text, targetLang = 'ar', question = null) {
    const cleanText = String(text || '').trim();
    if (!cleanText) {
      throw new Error('Aucun terme médical à expliquer.');
    }

    const langNames = {
      ar: 'arabe (العربية) avec équivalent médical français/international entre parenthèses si utile',
      en: 'anglais',
      fr: 'français',
      de: 'allemand'
    };
    const langLabel = langNames[String(targetLang || 'ar').toLowerCase()] || 'français';
    const ctx = resolveAiModuleContext(question);
    const qSnippet = question
      ? `Contexte QCM (${ctx.moduleName} - ${question.chapterTitle || ctx.defaultChapter}) : "${String(question.question || question.statement || '').slice(0, 260)}"`
      : `Spécialité : ${ctx.moduleName}`;

    const systemInstruction = `Tu es le ${ctx.tutorTitle} de PédiaDrill (${ctx.specialtyTitle}).
Explique de façon claire, médicale et concise le terme, sigle ou passage sélectionné, en ${langLabel}.
Règles strictes :
- Va droit au but en 2 à 4 phrases courtes maximum (définition clinique + intérêt diagnostique ou piège fréquent si pertinent).
- Pas d'introduction, pas de politesse, pas de syntaxe LaTeX.`;

    const prompt = `${qSnippet}\n\nTerme ou passage sélectionné à expliquer :\n"${cleanText}"`;
    const result = await this.callWithFallback(prompt, systemInstruction, 900);
    return {
      explanation: cleanLatexMath(result.text).trim(),
      targetLang: String(targetLang || 'ar').toLowerCase(),
      modelUsed: result.modelUsed
    };
  }
}

export const geminiService = new GeminiService();

if (typeof window !== 'undefined') {
  window.geminiService = geminiService;
}
