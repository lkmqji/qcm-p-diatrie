// Gemini API Service with User Multi-Key Pool, Round-Robin Rotation, Resilience Cascade & Local Fallback (100% Modèles Flash)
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
 * Cascade de résilience ordonnée : EXCLUSIVEMENT des modèles Flash valides
 * Priorise la vitesse de Gemini 3 Flash avec Gemini 2.5 Flash et Flash Lite en secours
 */
export const MODEL_CASCADE = [
  "gemini-3-flash-preview",
  "gemini-3.5-flash-lite",
  "gemini-flash-lite-latest",
  "gemini-2.5-flash",
  "gemini-2.5-flash-lite"
];

export const DEFAULT_GEMINI_PROXY_URL = "https://qcm-p-diatrie-coral.vercel.app/api/gemini";

/**
 * Traduit une erreur brute Gemini / HTTP en diagnostic clair pour l'utilisateur
 */
export function summarizeGeminiError(err) {
  const msg = String((err && err.message) || err || '').trim();
  if (!msg || msg.includes('NO_API_KEY_CONFIGURED') || msg.includes('PROXY_NOT_CONFIGURED')) {
    return 'Aucune clé API Gemini active (configurez une clé dans Paramètres ou sur Vercel).';
  }
  if (
    msg.includes('bound service account is deleted or disabled') ||
    msg.includes('ACCOUNT_STATE_INVALID') ||
    msg.includes('UPSTREAM_AUTH_FAILED')
  ) {
    return 'Clé API refusée par Google (HTTP 401) : le projet Google Cloud ou son compte de service est suspendu ou supprimé. Créez une nouvelle clé dans Google AI Studio.';
  }
  if (msg.includes('API_KEY_INVALID') || msg.includes('401')) {
    return 'Clé API Gemini invalide ou révoquée (HTTP 401). Vérifiez la clé saisie dans Paramètres.';
  }
  if (msg.includes('403') || msg.includes('PERMISSION_DENIED')) {
    return 'Accès refusé par Google (HTTP 403) : API Generative Language désactivée, projet suspendu ou restriction de domaine sur la clé.';
  }
  if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
    return 'Quota Gemini temporairement atteint (HTTP 429). Patientez 60 secondes ou ajoutez une seconde clé API.';
  }
  if (msg.includes('503') || msg.includes('UNAVAILABLE') || msg.includes('high demand')) {
    return 'Serveurs Google Gemini momentanément saturés (HTTP 503). Réessayez dans quelques instants.';
  }
  if (msg.includes('AbortError') || msg.includes('aborted') || msg.includes('timeout')) {
    return 'Délai réseau dépassé lors de la connexion à Gemini. Vérifiez votre connexion Internet.';
  }
  return msg.length > 220 ? `${msg.slice(0, 220)}...` : msg;
}

/**
 * Nettoyeur et convertisseur de formules / balises LaTeX en texte clair médical lisible.
 * Supprime les syntaxes cryptiques (\\text{}, \\mathbf{}, \\times, \\frac, etc.) générées parfois par les LLMs.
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

export class GeminiService {
  constructor() {
    this._loadKeys();
    // Filtrage strict : seuls les modèles comportant 'flash' sont admis
    this.allowedModels = MODEL_CASCADE.filter(m => m.toLowerCase().includes('flash'));
    this.activeModel = this.allowedModels[0] || "gemini-3-flash-preview";
    this.lastSuccessfulModel = null;
    this.keyIndex = 0;
    this._loadQuarantines();
    this.callLogs = [];
    this.lastErrorDiagnostic = '';
    this.proxyDisabledUntil = 0;
  }

  _resolveProxyEndpoint() {
    try {
      if (typeof localStorage !== 'undefined') {
        const customProxy = (localStorage.getItem('pedia_gemini_proxy_url') || '').trim();
        if (customProxy) return customProxy;
      }
      if (typeof window !== 'undefined' && window.location && typeof window.location.hostname === 'string') {
        const host = window.location.hostname.toLowerCase();
        if (host.endsWith('.vercel.app')) {
          return `${window.location.origin}/api/gemini`;
        }
      }
    } catch (_) {}
    return DEFAULT_GEMINI_PROXY_URL;
  }

  clearQuarantines() {
    this.quarantinedKeys.clear();
    this.quarantinedModels.clear();
    this.proxyDisabledUntil = 0;
    this.lastErrorDiagnostic = '';
    this._saveQuarantines();
  }

  _loadKeys() {
    let stored = '';
    try {
      stored = (typeof localStorage !== 'undefined' ? localStorage.getItem('pedia_gemini_key') || '' : '').trim();
    } catch (_) {}

    if (stored) {
      // Supporte une clé unique ou plusieurs clés séparées par virgule, point-virgule ou retour à la ligne
      const parsed = stored.split(/[\n,;]+/).map(k => k.trim()).filter(Boolean);
      this.apiKeys = Array.from(new Set(parsed));
    } else {
      this.apiKeys = [];
    }
  }

  hasApiKeys() {
    return Array.isArray(this.apiKeys) && this.apiKeys.length > 0;
  }

  getKeyCount() {
    return Array.isArray(this.apiKeys) ? this.apiKeys.length : 0;
  }

  _loadQuarantines() {
    this.quarantinedModels = new Map(); // model -> timestamp expiry
    this.quarantinedKeys = new Map();   // key -> timestamp expiry
    try {
      if (typeof localStorage === 'undefined') return;
      const now = Date.now();
      const qk = JSON.parse(localStorage.getItem('pedia_gemini_quarantined_keys') || '{}');
      for (const [k, exp] of Object.entries(qk)) {
        // Plafonner les quarantaines de clés restaurées à 5 minutes max pour éviter les blocages fantômes de 24h
        if (exp > now) {
          const cappedExp = Math.min(exp, now + 5 * 60 * 1000);
          this.quarantinedKeys.set(k, cappedExp);
        }
      }
      const qm = JSON.parse(localStorage.getItem('pedia_gemini_quarantined_models') || '{}');
      for (const [m, exp] of Object.entries(qm)) {
        // Ignorer les vieilles quarantaines excessives (> 60s) pour ne pas figer les modèles
        if (exp > now && (exp - now) <= 60 * 1000) this.quarantinedModels.set(m, exp);
      }
    } catch (_) {}
  }

  _saveQuarantines() {
    try {
      if (typeof localStorage === 'undefined') return;
      const qkObj = Object.fromEntries(this.quarantinedKeys);
      localStorage.setItem('pedia_gemini_quarantined_keys', JSON.stringify(qkObj));
      const qmObj = Object.fromEntries(this.quarantinedModels);
      localStorage.setItem('pedia_gemini_quarantined_models', JSON.stringify(qmObj));
    } catch (_) {}
  }

  setApiKey(key) {
    if (typeof localStorage !== 'undefined') {
      if (key && key.trim()) {
        localStorage.setItem('pedia_gemini_key', key.trim());
      } else {
        localStorage.removeItem('pedia_gemini_key');
      }
    }
    this._loadKeys();
    // Clear stale quarantines whenever user updates/replaces API keys
    this.keyIndex = 0;
    this.clearQuarantines();
  }

  getApiKey() {
    return this.apiKeys.join('\n');
  }

  _isModelQuarantined(model) {
    if (!this.quarantinedModels.has(model)) return false;
    const expiry = this.quarantinedModels.get(model);
    if (Date.now() > expiry) {
      this.quarantinedModels.delete(model);
      this._saveQuarantines();
      return false;
    }
    return true;
  }

  _isKeyQuarantined(key) {
    if (!this.quarantinedKeys.has(key)) return false;
    const expiry = this.quarantinedKeys.get(key);
    if (Date.now() > expiry) {
      this.quarantinedKeys.delete(key);
      this._saveQuarantines();
      return false;
    }
    return true;
  }

  _quarantineKey(key, durationMs = 15 * 60 * 1000) {
    this.quarantinedKeys.set(key, Date.now() + durationMs);
    this._saveQuarantines();
  }

  _quarantineModel(model, durationMs = 60 * 1000) {
    this.quarantinedModels.set(model, Date.now() + durationMs);
    this._saveQuarantines();
  }

  _getKeyAlias(key) {
    if (!key) return 'Inconnue';
    const idx = this.apiKeys.indexOf(key);
    const prefix = idx >= 0 ? `Clé #${idx + 1}` : 'Clé';
    return `${prefix} (${key.slice(0, 8)}...)`;
  }

  /**
   * Appel sécurisé via le Proxy Serverless Vercel (/api/gemini) lorsque aucune clé locale n'est présente
   * ou lorsque toutes les clés locales de l'utilisateur ont échoué.
   */
  async _callServerProxy(prompt, systemInstruction, maxTokens, options = {}) {
    if (Date.now() < this.proxyDisabledUntil && !options.forceProxyCheck) {
      const skipErr = new Error('PROXY_NOT_CONFIGURED: Proxy serveur temporairement indisponible.');
      skipErr.code = 'PROXY_NOT_CONFIGURED';
      throw skipErr;
    }

    const proxyUrl = this._resolveProxyEndpoint();
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timeoutMs = maxTokens >= 2000 ? 25000 : 12000;
    const timeoutId = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;

    try {
      const response = await fetch(proxyUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Pedia-Client': 'web-or-capacitor'
        },
        body: JSON.stringify({
          prompt,
          systemInstruction: systemInstruction || '',
          maxTokens,
          responseMimeType: options && options.responseMimeType ? options.responseMimeType : undefined,
          preferredModel: this.lastSuccessfulModel || this.activeModel
        }),
        signal: controller ? controller.signal : undefined
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        const code = errData?.error || '';
        const msg = errData?.message || response.statusText || 'Proxy error';
        if (response.status === 404 || response.status === 503 || code === 'PROXY_NOT_CONFIGURED') {
          this.proxyDisabledUntil = Date.now() + 2 * 60 * 1000;
          const pErr = new Error(`PROXY_NOT_CONFIGURED: ${msg}`);
          pErr.code = 'PROXY_NOT_CONFIGURED';
          throw pErr;
        }
        throw new Error(`HTTP ${response.status} (${code || 'Proxy'}): ${msg}`);
      }

      const data = await response.json();
      if (!data || typeof data.text !== 'string' || !data.text.trim()) {
        throw new Error('Proxy returned empty text');
      }

      const rawText = data.text.trim();
      const modelUsed = data.modelUsed || 'gemini-2.5-flash';
      this.lastSuccessfulModel = modelUsed;
      this.lastErrorDiagnostic = '';
      this.callLogs.push({ model: modelUsed, key: 'Serveur Vercel', success: true, timestamp: Date.now() });
      if (this.callLogs.length > 100) {
        this.callLogs.splice(0, this.callLogs.length - 100);
      }

      return {
        text: (options && options.skipLatexClean) ? rawText : cleanLatexMath(rawText),
        modelUsed
      };
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }
  }

  /**
   * Test de diagnostic en 1 clic depuis la modale Paramètres :
   * Purge toutes les quarantaines, teste les clés saisies (ou enregistrées) + le proxy Vercel,
   * et retourne un rapport détaillé clair.
   */
  async testConnection(candidateRawKeys = null) {
    this.clearQuarantines();

    const keysToTest = (typeof candidateRawKeys === 'string')
      ? Array.from(new Set(candidateRawKeys.split(/[\n,;]+/).map(k => k.trim()).filter(Boolean)))
      : [...this.apiKeys];

    const keyReports = [];
    let firstWorking = null;

    for (let i = 0; i < keysToTest.length; i++) {
      const key = keysToTest[i];
      const alias = `Clé #${i + 1} (${key.slice(0, 6)}...)`;
      const t0 = Date.now();
      let keyOk = false;
      let lastErr = '';

      for (const model of this.allowedModels) {
        try {
          const res = await this._callModel(model, 'Réponds uniquement : OK', '', 24, key, { skipLatexClean: true });
          if (res && res.text) {
            const latencyMs = Date.now() - t0;
            keyReports.push({ alias, ok: true, model, latencyMs, detail: `Opérationnelle (${model} en ${latencyMs} ms)` });
            if (!firstWorking) firstWorking = { source: alias, model, latencyMs };
            keyOk = true;
            break;
          }
        } catch (err) {
          lastErr = String(err?.message || err);
          // Si la clé elle-même est morte (401/403), inutile de tester les 3 autres modèles sur cette clé
          if (lastErr.includes('401') || lastErr.includes('403') || lastErr.includes('API_KEY_INVALID') || lastErr.includes('PERMISSION_DENIED')) {
            break;
          }
        }
      }

      if (!keyOk) {
        keyReports.push({
          alias,
          ok: false,
          model: null,
          latencyMs: Date.now() - t0,
          detail: summarizeGeminiError(lastErr)
        });
      }
    }

    // Tester également le proxy serveur Vercel si aucune clé locale ne fonctionne
    let proxyReport = null;
    if (!firstWorking) {
      const t0 = Date.now();
      try {
        const pRes = await this._callServerProxy('Réponds uniquement : OK', '', 24, {
          skipLatexClean: true,
          forceProxyCheck: true
        });
        const latencyMs = Date.now() - t0;
        proxyReport = { ok: true, model: pRes.modelUsed, latencyMs, detail: `Serveur Cloud Vercel actif (${pRes.modelUsed} en ${latencyMs} ms)` };
        firstWorking = { source: 'Serveur Cloud Vercel', model: pRes.modelUsed, latencyMs };
      } catch (pErr) {
        const rawMsg = String(pErr?.message || '');
        const unconfigured = rawMsg.includes('PROXY_NOT_CONFIGURED');
        proxyReport = {
          ok: false,
          unconfigured,
          detail: unconfigured
            ? 'Serveur Cloud Vercel non configuré (variable GEMINI_API_KEYS absente sur Vercel).'
            : summarizeGeminiError(pErr)
        };
      }
    }

    return {
      ok: Boolean(firstWorking),
      firstWorking,
      testedKeyCount: keysToTest.length,
      keyReports,
      proxyReport
    };
  }

  /**
   * Exécution avec Pool Multi-Clés, Rotation Round-Robin, Circuit-Breaker persistant, Cascade & Secours Proxy Vercel :
   * - Alterne équitablement les requêtes sur le pool de clés API pour ne pas saturer les RPM/RPD
   * - En cas de 429 sur une clé, bascule instantanément sur la clé suivante (quarantaine courte 60s)
   * - En cas de 404, teste les autres clés si disponibles avant de passer au modèle suivant
   * - Si aucune clé locale n'est configurée (ou si toutes échouent), tente le proxy serveur sécurisé (/api/gemini)
   */
  async callWithFallback(prompt, systemInstruction = '', maxTokens = 2048, options = {}) {
    const allowProxy = !(options && options.disableServerProxy);

    if (!this.hasApiKeys()) {
      if (allowProxy) {
        try {
          return await this._callServerProxy(prompt, systemInstruction, maxTokens, options);
        } catch (proxyErr) {
          const proxyMsg = String(proxyErr?.message || '');
          if (!proxyMsg.includes('PROXY_NOT_CONFIGURED') && proxyErr?.name !== 'TypeError') {
            this.lastErrorDiagnostic = summarizeGeminiError(proxyErr);
            throw proxyErr;
          }
        }
      }
      const noKeyErr = new Error('NO_API_KEY_CONFIGURED: Aucune clé API Gemini configurée dans les Paramètres.');
      noKeyErr.code = 'NO_API_KEY_CONFIGURED';
      this.lastErrorDiagnostic = summarizeGeminiError(noKeyErr);
      throw noKeyErr;
    }

    const errors = [];

    // Déterminer le modèle prioritaire (dernier modèle ayant réussi ou activeModel non-quarantiné)
    const primary = (this.lastSuccessfulModel && !this._isModelQuarantined(this.lastSuccessfulModel))
      ? this.lastSuccessfulModel
      : (!this._isModelQuarantined(this.activeModel) ? this.activeModel : null);

    const candidateModels = primary
      ? [primary, ...this.allowedModels.filter(m => m !== primary)]
      : [...this.allowedModels];

    for (const model of candidateModels) {
      if (!model.toLowerCase().includes('flash')) continue;

      if (this._isModelQuarantined(model)) {
        continue;
      }

      const numKeys = this.apiKeys.length;
      const startIdx = this.keyIndex % (numKeys || 1);
      const orderedKeys = [];
      for (let i = 0; i < numKeys; i++) {
        orderedKeys.push(this.apiKeys[(startIdx + i) % numKeys]);
      }

      let attemptedCount = 0;
      let count429 = 0;
      let count503 = 0;
      let count404 = 0;
      let hitTransientClientError = false;

      for (const key of orderedKeys) {
        if (this._isKeyQuarantined(key)) {
          continue;
        }

        attemptedCount++;
        const keyAlias = this._getKeyAlias(key);

        try {
          this.activeModel = model;
          const result = await this._callModel(model, prompt, systemInstruction, maxTokens, key, options);
          if (result && result.text) {
            this.lastSuccessfulModel = model;
            this.lastErrorDiagnostic = '';
            this.quarantinedModels.delete(model);
            this.quarantinedKeys.delete(key);
            this._saveQuarantines();
            this.keyIndex = (this.keyIndex + 1) % (numKeys || 1);
            this.callLogs.push({ model, key: keyAlias, success: true, timestamp: Date.now() });
            if (this.callLogs.length > 100) {
              this.callLogs.splice(0, this.callLogs.length - 100);
            }
            return { text: result.text, modelUsed: model };
          }
        } catch (err) {
          const errMsg = err.message || '';
          errors.push({ model, key: keyAlias, error: errMsg });

          const is429 = errMsg.includes('429') || errMsg.includes('RESOURCE_EXHAUSTED');
          const isInvalidKey = errMsg.includes('403') || errMsg.includes('401') || errMsg.includes('API_KEY_INVALID') || errMsg.includes('PERMISSION_DENIED');
          const is404 = errMsg.includes('404') || errMsg.includes('NOT_FOUND');
          const isProjectRestricted404 = errMsg.includes('not available to new users');
          const is503 = errMsg.includes('503') || errMsg.includes('UNAVAILABLE') || errMsg.includes('high demand');
          const isClientNetOrTimeout = err.name === 'AbortError' || err.name === 'TypeError';

          if (isInvalidKey) {
            const isDeletedAccount = errMsg.includes('bound service account is deleted or disabled') || errMsg.includes('ACCOUNT_STATE_INVALID');
            console.warn(`[Gemini Multi-Key] Clé ${keyAlias} refusée (${isDeletedAccount ? '401 compte supprimé/suspendu' : '401/403'}) -> Quarantaine ${isDeletedAccount ? '1h' : '5 min'}.`);
            this._quarantineKey(key, isDeletedAccount ? 60 * 60 * 1000 : 5 * 60 * 1000);
            continue;
          } else if (is429) {
            count429++;
            console.warn(`[Gemini Multi-Key] Clé ${keyAlias} quota épuisé (429) sur ${model} -> Quarantaine clé 60s & bascule clé suivante.`);
            this._quarantineKey(key, 60 * 1000);
            continue;
          } else if (isProjectRestricted404) {
            // Restriction spécifique à l'ancienneté du projet Google Cloud de cette clé : tester les autres clés !
            count404++;
            console.warn(`[Gemini Multi-Key] Modèle ${model} restreint pour ${keyAlias} -> Essai clé suivante.`);
            continue;
          } else if (is404) {
            count404 = attemptedCount;
            console.warn(`[Gemini Multi-Key] Modèle ${model} indisponible (404) -> Bascule immédiate au modèle suivant.`);
            break;
          } else if (is503) {
            count503++;
            console.warn(`[Gemini Multi-Key] Modèle ${model} sous tension Google (503) avec ${keyAlias} -> Bascule clé suivante.`);
            continue;
          } else if (isClientNetOrTimeout) {
            hitTransientClientError = true;
            console.warn(`[Gemini Flash Cascade] ${model} interrompu (réseau/délai) -> Bascule modèle suivant sans quarantaine.`);
            break;
          } else {
            console.warn(`[Gemini Flash Cascade] ${model} avec ${keyAlias} échoué (${errMsg}) -> Bascule modèle suivant.`);
            break;
          }
        }
      }

      if (attemptedCount > 0 && !hitTransientClientError) {
        if (count404 === attemptedCount && count404 > 0) {
          this._quarantineModel(model, 5 * 60 * 1000);
        } else if (count429 === attemptedCount || count503 === attemptedCount) {
          this._quarantineModel(model, 60 * 1000);
        }
      }
    }

    // Secours ultime : si toutes les clés locales de l'utilisateur ont échoué (ex. projet suspendu 401), tenter le proxy serveur Vercel
    if (allowProxy) {
      try {
        return await this._callServerProxy(prompt, systemInstruction, maxTokens, options);
      } catch (_) {}
    }

    const combinedErr = new Error(`All Gemini Flash models and keys failed: ${JSON.stringify(errors)}`);
    this.lastErrorDiagnostic = errors.length > 0
      ? summarizeGeminiError(errors[0].error)
      : 'Toutes les clés API Gemini sont en quarantaine temporaire. Ouvrez Paramètres > Tester la connexion IA pour réinitialiser.';
    throw combinedErr;
  }

  async _callModel(model, prompt, systemInstruction, maxTokens, apiKey, options = {}) {
    if (!model.toLowerCase().includes('flash')) {
      throw new Error(`Modèle non autorisé (${model}) : seuls les modèles Flash sont autorisés.`);
    }

    const keyToUse = apiKey || (this.apiKeys.length > 0 ? this.apiKeys[this.keyIndex % this.apiKeys.length] : '');
    if (!keyToUse) {
      throw new Error('NO_API_KEY_CONFIGURED: Aucune clé API Gemini configurée.');
    }
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

    const contents = [
      {
        role: "user",
        parts: [{ text: prompt }]
      }
    ];

    const generationConfig = {
      temperature: 0.2,
      maxOutputTokens: maxTokens
    };

    if (options && options.responseMimeType) {
      generationConfig.responseMimeType = options.responseMimeType;
    }

    // Optimisation de latence : désactiver le budget de pensée cachée pour les modèles compatibles
    const allowThinkingDisable = !(options && options.skipThinkingConfig);
    const supportsThinkingToggle = model.includes('gemini-3-flash-preview') || model.includes('gemini-2.5-flash');
    if (allowThinkingDisable && supportsThinkingToggle) {
      generationConfig.thinkingConfig = { thinkingBudget: 0 };
    }

    const body = {
      contents,
      generationConfig
    };

    if (systemInstruction) {
      body.systemInstruction = {
        parts: [{ text: systemInstruction }]
      };
    }

    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    // Timeout adaptatif : 12s pour requêtes courtes (CROQ/Tuteur/Traduction), 24s pour notes cliniques exhaustives (2500 tokens)
    const timeoutMs = maxTokens >= 2000 ? 24000 : 12000;
    const timeoutId = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": keyToUse
        },
        body: JSON.stringify(body),
        signal: controller ? controller.signal : undefined
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        const errMessage = errData.error?.message || response.statusText;
        if (
          response.status === 400 &&
          allowThinkingDisable &&
          supportsThinkingToggle &&
          /thinking/i.test(String(errMessage || ''))
        ) {
          return this._callModel(model, prompt, systemInstruction, maxTokens, keyToUse, {
            ...options,
            skipThinkingConfig: true
          });
        }
        throw new Error(`HTTP ${response.status}: ${errMessage}`);
      }

      const data = await response.json();
      const candidate = data.candidates?.[0];
      const textPart = candidate?.content?.parts?.find(p => p.text);
      if (!textPart || !textPart.text) {
        throw new Error("No candidate text returned");
      }

      const rawText = textPart.text.trim();
      return {
        text: (options && options.skipLatexClean) ? rawText : cleanLatexMath(rawText)
      };
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }
  }

  /**
   * Evaluate CROQ free text answer against standard official answer
   * Must return score (0-100), isValid (>= 75%), explanation, modelUsed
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

    const userPrompt = `CONTEXTE CLINIQUE : ${clinicalCase || "Aucun"}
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
        feedback: cleanLatexMath(parsed.feedback || (score >= 75 ? "Réponse conforme aux critères attendus." : "Réponse incomplète ou imprécise.")),
        reasoningNote: cleanLatexMath(parsed.reasoningNote || "Raisonnement clinique analysé."),
        modelUsed: result.modelUsed
      };
    } catch (err) {
      if (err && String(err.message || '').includes('NO_API_KEY_CONFIGURED')) {
        console.info("CROQ evaluation using local semantic evaluator (no Gemini API key configured).");
      } else {
        console.warn("Gemini CROQ evaluation failed, fallback to local semantic evaluation:", err);
      }
      return this.localEvaluateCroq(expectedAnswer, userAnswer);
    }
  }

  /**
   * Offline / Local semantic matcher for CROQ when offline or API exhausted
   * Uses whole-word and prefix-stem matching (preventing short substring false positives)
   */
  localEvaluateCroq(expectedAnswer, userAnswer) {
    if (!userAnswer || !userAnswer.trim()) {
      return {
        score: 0,
        isValid: false,
        feedback: "Aucune réponse saisie.",
        reasoningNote: "Prenez le temps de formuler les mots-clés essentiels.",
        modelUsed: "Moteur sémantique local"
      };
    }

    const stopWords = new Set([
      'les', 'des', 'une', 'dans', 'pour', 'avec', 'sans', 'par', 'sur', 'est',
      'sont', 'que', 'qui', 'aux', 'elle', 'ils', 'mais', 'plus', 'tres', 'tout',
      'tous', 'chez', 'peut', 'etre', 'avoir', 'faire', 'comme', 'cette', 'dont',
      'aussi', 'entre', 'vers', 'sous', 'donc', 'alors', 'ainsi'
    ]);

    const tokenize = (s) => (s || "")
      .toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter(w => w.length > 2 && !stopWords.has(w));

    const wordsMatch = (expectedWord, userWord) => {
      if (expectedWord === userWord) return true;
      // Handle simple French plural/feminine inflections (-s, -x, -e, -es)
      const stripInflection = (w) => w.replace(/(es|s|x|e)$/, '');
      if (expectedWord.length >= 4 && userWord.length >= 4 && stripInflection(expectedWord) === stripInflection(userWord)) {
        return true;
      }
      // Stem prefix match for longer medical words (e.g. cephal... / vomiss...)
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
      return { score: 100, isValid: true, feedback: "Réponse validée.", reasoningNote: "OK", modelUsed: "Local" };
    }

    const expSet = new Set(expWords);
    let matched = 0;
    for (const w of expSet) {
      if (userWords.some(uw => wordsMatch(w, uw))) {
        matched++;
      }
    }

    const ratio = matched / expSet.size;
    const score = Math.round(ratio * 100);
    return {
      score,
      isValid: score >= 75,
      feedback: `Évaluation locale hors-ligne : ${matched}/${expSet.size} concepts clés retrouvés.`,
      reasoningNote: "Vérifiez la concordance avec les termes précis de la réponse officielle.",
      modelUsed: "Moteur Local Hors-Ligne"
    };
  }

  /**
   * Generate complete, exhaustive clinical reasoning note for mistake or review
   */
  async generateReasoningNote(question, selectedLetters, isCroq = false, studentCroq = "", clinicalCaseContext = null) {
    const correctOptions = (question.options || []).filter(o => o.is_correct);
    const correctLetters = correctOptions.map(o => o.letter).join(", ");
    const allOptionsText = (question.options || []).map(o => `${o.letter}) ${o.text}`).join("\n");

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

  // Note: ne pas numéroter "5." après les 4 sections attendues pour éviter que le modèle recopie ce titre en section 5
RÈGLE DE FORMATAGE (ne pas inclure dans la réponse) :
- INTERDICTION TOTALE d'utiliser la syntaxe ou des balises LaTeX (strictement interdit : \\text{}, \\mathbf{}, \\times, \\frac{}, etc.).
- Écris TOUJOURS les calculs, posologies, poids et unités en texte français clair et direct (exemples : "14 g/dl", "3 kg", "×", "/").

Rédige en français médical soigné, rigoureux, direct et complet. Ne coupe aucune phrase, ne saute aucune étape.`;

    const userPrompt = `MODULE : ${moduleName} - ${question.chapterTitle || defaultChapter}
QUESTION : ${question.question || question.statement}
${clinicalPromptSection ? clinicalPromptSection : (question.clinical_case ? `CAS CLINIQUE COMPLET : ${question.clinical_case}\n` : "")}
PROPOSITIONS PROPOSÉES :
${allOptionsText || "Question ouverte (CROQ)"}

RÉPONSE(S) OFFICIELLEMENT CORRECTE(S) : ${correctLetters || question.croq_answer}
RÉPONSE SÉLECTIONNÉE PAR L'ÉTUDIANT : ${isCroq ? studentCroq : (selectedLetters.join(", ") || "Aucune")}
EXPLICATION OFFICIELLE DISPONIBLE DANS LA BASE : ${question.explanation || "Aucune explication fournie dans la base."}

Rédige l'explication clinique complète et approfondie sans aucune coupure. ${clinicalPromptSection ? "Prends impérativement en compte l'histoire clinique et l'évolution depuis la question 1 pour éclairer cette étape." : ''} À l'étape 2, justifie impérativement et de façon complète chaque proposition une par une.`;

    try {
      const result = await this.callWithFallback(userPrompt, systemPrompt, 2500);
      return {
        note: cleanLatexMath(result.text),
        modelUsed: result.modelUsed
      };
    } catch (err) {
      console.warn("Reasoning note generation failed, fallback to structured official explanation:", err);
      const diag = this.lastErrorDiagnostic || summarizeGeminiError(err);
      const chosenStr = isCroq ? studentCroq : (selectedLetters.join(", ") || "Aucune");
      const expStr = question.explanation ? question.explanation.trim() : `Se référer aux critères diagnostiques officiels de ${moduleName.toLowerCase()}.`;
      const corrStr = correctLetters || question.croq_answer || "Réponse officielle";

      let localNote = `> ⚠️ **Diagnostic IA :** ${diag}\n\n`;
      localNote += `### 1. 🎯 PIÈGE CLINIQUE & ANALYSE DE L'ERREUR :\n`;
      localNote += `* **Votre sélection :** ${chosenStr}\n`;
      localNote += `* **Réponse attendue :** ${corrStr}\n`;
      localNote += `* **Analyse & Piège :** ${expStr}\n\n`;

      localNote += `### 2. 📋 JUSTIFICATION PROPOSITION PAR PROPOSITION :\n`;
      if (question.options && question.options.length > 0) {
        question.options.forEach(o => {
          const status = o.is_correct ? "VRAIE" : "FAUSSE";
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

      localNote += `### 4. 💡 RÈGLE D'OR & MÉMO CONCOURS :\n`;
      localNote += `> **Règle d'or :** En ${moduleName.toLowerCase()} (*${question.chapterTitle || moduleName}*), toujours retenir la notion clé : **${corrStr}** (conforme aux recommandations et consensus officiels).`;

      return {
        note: cleanLatexMath(localNote),
        modelUsed: "Synthèse Clinique Locale (Hors-Ligne)",
        isFallback: true,
        diagnostic: diag
      };
    }
  }


  /**
   * Generate a consolidated clinical case synthesis note (Flash models)
   * Explains the clinical case, highlights the traps of failed questions,
   * provides clinical reasoning and a high-yield exam memo.
   */
  async generateClinicalCaseSynthesisNote(clinicalCaseText, subQuestions = [], results = [], chapterTitle = null) {
    const ctx = resolveAiModuleContext(subQuestions && subQuestions[0] ? subQuestions[0] : null);
    const effectiveChapterTitle = chapterTitle || ctx.moduleName;
    let questionsBreakdown = "";
    subQuestions.forEach((sq, idx) => {
      const res = results[idx] || {};
      const statusIcon = res.isCorrect ? "✅ JUSTE" : "❌ FAUX";
      const userAns = res.userAnswer || "Aucune";
      const correctAns = res.correctAnswer || sq.croq_answer || "N/A";
      questionsBreakdown += `Question ${idx + 1} (${statusIcon}) :\n`;
      questionsBreakdown += `- Énoncé : ${sq.question || sq.statement || ""}\n`;
      questionsBreakdown += `- Réponse étudiant : ${userAns}\n`;
      questionsBreakdown += `- Réponse attendue : ${correctAns}\n`;
      if (sq.explanation) questionsBreakdown += `- Explication base : ${sq.explanation}\n`;
      questionsBreakdown += `\n`;
    });

    const failedQuestions = results.filter(r => !r.isCorrect);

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
- Écris tout en français médical clair ("12 g/dl", "5 mg/kg", "x", "/").`;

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
      console.warn("Clinical case synthesis note generation failed, fallback to local summary:", err);
      const diag = this.lastErrorDiagnostic || summarizeGeminiError(err);
      let localNote = `> ⚠️ **Diagnostic IA :** ${diag}\n\n`;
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
        modelUsed: "Synthèse Clinique Locale (Hors-Ligne)",
        isFallback: true,
        diagnostic: diag
      };
    }
  }

  /**
   * Question-in-context AI chat tutor (Flash models only)
   * Answers student queries specifically focused on the current QCM / CROQ
   */
  async askAboutQuestion(question, conversationHistory = [], userMessage, clinicalCaseContext = null) {
    if (!question) {
      return {
        text: "Aucune question active n'est actuellement chargée dans l'Arène.",
        modelUsed: "Tuteur Local"
      };
    }

    const correctOptions = (question.options || []).filter(o => o.is_correct);
    const correctLetters = correctOptions.map(o => o.letter).join(", ");
    const allOptionsText = (question.options || []).map(o => `${o.letter}) ${o.text}`).join("\n");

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
5. 🚫 RÈGLE STRICTE SUR LES CALCULS, DOSES ET FORMULES :
- INTERDICTION TOTALE d'utiliser la syntaxe ou des balises LaTeX (strictement interdit : \\text{}, \\mathbf{}, \\times, \\frac{}, \\cdot, etc.).
- Écris TOUJOURS les calculs, posologies, poids et unités en texte français clair et direct (exemples : "14 g/dl" et JAMAIS "14\\text{ g/dl}", "Poids = 3 kg" et JAMAIS "\\mathbf{3}\\text{ kg}", "Déficit = 4 g/dl", "×" ou "x" au lieu de "\\times", "/" au lieu de "\\frac").`;

    let promptWithContext = '';
    if (!conversationHistory || conversationHistory.length === 0) {
      promptWithContext = `Voici ma question sur ce QCM : "${userMessage}"`;
    } else {
      const historyStr = conversationHistory.map(m => `${m.role === 'user' ? 'Étudiant' : 'Tuteur IA'} : ${m.text}`).join('\n\n');
      promptWithContext = `Historique de la discussion :\n${historyStr}\n\nNouvelle question de l'étudiant : "${userMessage}"`;
    }

    try {
      const result = await this.callWithFallback(promptWithContext, systemInstruction, 1024);
      return {
        text: cleanLatexMath(result.text),
        modelUsed: result.modelUsed
      };
    } catch (err) {
      console.warn("askAboutQuestion failed:", err);
      const diag = this.lastErrorDiagnostic || summarizeGeminiError(err);
      const corrStr = correctLetters || question.croq_answer || "Réponse officielle";
      return {
        text: cleanLatexMath(`⚠️ **Connexion IA impossible** : ${diag}\n\n*Rappel hors-ligne de la base pour ce QCM :*\n- **Bonne réponse :** **${corrStr}**\n- **Explication :** ${question.explanation || 'Consultez le cours de référence.'}`),
        modelUsed: "Secours Local Hors-Ligne",
        isFallback: true,
        diagnostic: diag
      };
    }
  }

  /**
   * Translate arbitrary highlighted medical text via Gemini Flash (manual fallback when Google Translate fails)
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
   * Explain a highlighted medical term, abbreviation or phrase concisely using Gemini Flash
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


