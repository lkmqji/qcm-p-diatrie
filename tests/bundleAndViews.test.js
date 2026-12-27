import test, { afterEach } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createMemoryStorage } from './helpers/mockDom.js';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');

const origGlobalDocument = globalThis.document;
const origGlobalLocalStorage = globalThis.localStorage;
const origGlobalWindow = globalThis.window;

afterEach(() => {
  if (origGlobalDocument === undefined) delete globalThis.document;
  else globalThis.document = origGlobalDocument;

  if (origGlobalLocalStorage === undefined) delete globalThis.localStorage;
  else globalThis.localStorage = origGlobalLocalStorage;

  if (origGlobalWindow === undefined) delete globalThis.window;
  else globalThis.window = origGlobalWindow;
});

function collectJsFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectJsFiles(full));
    } else if (entry.name.endsWith('.js')) {
      results.push(full);
    }
  }
  return results;
}

function createFakeElement(tag = 'div', id = '') {
  const classes = new Set();
  const attrs = {};
  const listeners = {};
  let innerHtmlValue = '';
  let childList = [];

  const el = {
    tagName: tag.toUpperCase(),
    id,
    style: {},
    dataset: {},
    value: '',
    textContent: '',
    disabled: false,
    checked: false,
    title: '',
    alt: '',
    src: '',
    children: childList,
    parentNode: { insertBefore() {} },
    parentElement: null,
    classList: {
      add(...tokens) { tokens.forEach(t => classes.add(t)); },
      remove(...tokens) { tokens.forEach(t => classes.delete(t)); },
      toggle(token, force) {
        if (force === true) { classes.add(token); return true; }
        if (force === false) { classes.delete(token); return false; }
        if (classes.has(token)) { classes.delete(token); return false; }
        classes.add(token);
        return true;
      },
      contains(token) { return classes.has(token); }
    },
    set className(val) {
      classes.clear();
      String(val || '').split(/\s+/).filter(Boolean).forEach(t => classes.add(t));
    },
    get className() {
      return Array.from(classes).join(' ');
    },
    set innerHTML(val) {
      innerHtmlValue = String(val || '');
      childList.length = 0;
    },
    get innerHTML() {
      return innerHtmlValue;
    },
    get firstElementChild() {
      if (childList.length > 0) return childList[0];
      const synthetic = createFakeElement('div');
      synthetic.innerHTML = innerHtmlValue;
      return synthetic;
    },
    appendChild(child) {
      child.parentElement = el;
      childList.push(child);
      return child;
    },
    remove() {},
    setAttribute(k, v) { attrs[k] = String(v); },
    getAttribute(k) { return attrs[k] ?? null; },
    addEventListener(ev, cb) {
      if (!listeners[ev]) listeners[ev] = [];
      listeners[ev].push(cb);
    },
    closest() { return null; },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    scrollIntoView() {},
    focus() {},
    click() {
      if (typeof el.onclick === 'function') el.onclick({ target: el });
      (listeners.click || []).forEach(cb => cb({ target: el }));
    }
  };
  return el;
}

function buildMockBrowserContext() {
  const elementsById = new Map();
  const getOrCreateById = (id) => {
    if (!elementsById.has(id)) {
      elementsById.set(id, createFakeElement('div', id));
    }
    return elementsById.get(id);
  };

  let backButtonHandler = null;
  const listeners = {};
  const storage = createMemoryStorage();

  const mockDocument = {
    readyState: 'complete',
    body: createFakeElement('body'),
    activeElement: null,
    hidden: false,
    getElementById: (id) => getOrCreateById(id),
    querySelector: () => null,
    querySelectorAll: () => [],
    createElement: (tag) => createFakeElement(tag),
    addEventListener: (ev, cb) => {
      listeners[ev] = cb;
    }
  };

  const sandbox = {
    console,
    setTimeout,
    clearTimeout,
    setInterval: () => 1,
    clearInterval: () => {},
    requestAnimationFrame: (cb) => cb(),
    Date,
    Math,
    JSON,
    Intl,
    URL,
    Promise,
    Set,
    Map,
    Array,
    Object,
    String,
    Number,
    Boolean,
    Error,
    RegExp,
    encodeURIComponent,
    decodeURIComponent,
    localStorage: storage,
    document: mockDocument,
    fetch: async () => ({ ok: false, status: 404, json: async () => ({}) }),
    navigator: {
      onLine: true
    },
    PEDIA_CHAPTERS: [
      { id: 'ch_1', title: 'Déshydratation aiguë', count: 1 }
    ],
    PEDIA_QUESTIONS: [
      {
        uid: 'ch_1_1',
        chapterId: 'ch_1',
        chapterTitle: 'Déshydratation aiguë',
        id: 1,
        type: 'QCU',
        is_croq: false,
        question: 'Quel critère définit une déshydratation sévère ?',
        options: [
          { id: 1, letter: 'A', text: 'Perte > 10% du poids', is_correct: true },
          { id: 2, letter: 'B', text: 'Perte < 3%', is_correct: false }
        ],
        explanation: 'Critère OMS > 10%.'
      }
    ],
    PSY_CHAPTERS: [
      { id: 'psy_ch_1', title: 'Troubles anxieux', count: 1 }
    ],
    PSY_QUESTIONS: [
      {
        uid: 'psy_ch_1_1',
        chapterId: 'psy_ch_1',
        chapterTitle: 'Troubles anxieux',
        id: 1,
        type: 'QCU',
        is_croq: false,
        question: 'Critère DSM du trouble panique ?',
        options: [
          { id: 10, letter: 'A', text: 'Attaques de panique récurrentes inattendues', is_correct: true }
        ],
        explanation: 'Critère A.'
      }
    ],
    Capacitor: {
      Plugins: {
        App: {
          addListener(eventName, cb) {
            if (eventName === 'backButton') backButtonHandler = cb;
          },
          exitAppCalled: false,
          exitApp() {
            this.exitAppCalled = true;
          }
        }
      }
    },
    scrollTo: () => {},
    addEventListener: (ev, cb) => {
      listeners[`win_${ev}`] = cb;
    }
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;

  return {
    sandbox,
    elementsById,
    getBackHandler: () => backButtonHandler,
    getWindowKeydownHandler: () => listeners.win_keydown
  };
}

test('Production bundle & modular sources contain zero blocking dialogs, dead calls, or leftover ESM keywords', () => {
  const bundleCode = fs.readFileSync(path.join(ROOT_DIR, 'src', 'app.bundle.js'), 'utf8');

  assert.equal(bundleCode.includes('showNotificationToast'), false, 'Bundle must not call removed showNotificationToast');
  assert.equal(/^\s*(import\s+|export\s+)/m.test(bundleCode), false, 'Bundle IIFE must have zero unstripped import/export lines');

  const uiFiles = [
    ...collectJsFiles(path.join(ROOT_DIR, 'src', 'views')),
    ...collectJsFiles(path.join(ROOT_DIR, 'src', 'utils')),
    ...collectJsFiles(path.join(ROOT_DIR, 'src', 'state')),
    path.join(ROOT_DIR, 'src', 'app.js')
  ];

  for (const file of uiFiles) {
    const src = fs.readFileSync(file, 'utf8');
    const rel = path.relative(ROOT_DIR, file);
    assert.equal(/\balert\s*\(/.test(src), false, `${rel} must not use blocking alert()`);
    assert.equal(/\bconfirm\s*\(/.test(src), false, `${rel} must not use blocking confirm()`);
    assert.equal(/behavior\s*:\s*['"]smooth['"]/.test(src), false, `${rel} must not use laggy smooth scroll`);
  }
});

test('Offline vendors and build outputs satisfy PWA, Capacitor & hardened security/perf requirements', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'package.json'), 'utf8'));
  const templateHtml = fs.readFileSync(path.join(ROOT_DIR, 'template.html'), 'utf8');
  const rootIndexHtml = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
  const distIndexHtml = fs.readFileSync(path.join(ROOT_DIR, 'dist', 'index.html'), 'utf8');
  const swJs = fs.readFileSync(path.join(ROOT_DIR, 'sw.js'), 'utf8');
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'manifest.json'), 'utf8'));
  const vercelCfg = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'vercel.json'), 'utf8'));
  const firestoreRules = fs.readFileSync(path.join(ROOT_DIR, 'firestore.rules'), 'utf8');

  // Verify no duplicate HTML element IDs in template.html
  const idMatches = [...templateHtml.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  const seenIds = new Set();
  const dupIds = [];
  for (const id of idMatches) {
    if (seenIds.has(id)) dupIds.push(id);
    seenIds.add(id);
  }
  assert.deepEqual(dupIds, [], `Duplicate DOM IDs found in template.html: ${dupIds.join(', ')}`);

  // Verify CDN removal, local vendors, lean externalized index.html (<300 KB), zero inline scripts, and Agentation excluded in prod
  for (const [label, html] of [['index.html', rootIndexHtml], ['dist/index.html', distIndexHtml]]) {
    assert.ok(Buffer.byteLength(html, 'utf8') < 300 * 1024, `${label} must stay lean (<300 KB) via externalized assets`);
    assert.equal(html.includes('unpkg.com/lucide'), false, `${label} must not reference unpkg lucide CDN`);
    assert.equal(html.includes('canvas-confetti'), false, `${label} must not reference jsdelivr canvas-confetti CDN`);
    assert.equal(html.includes('./vendor/lucide.min.js'), true, `${label} must load local vendor/lucide.min.js`);
    assert.equal(html.includes('./vendor/confetti.browser.min.js'), true, `${label} must load local vendor/confetti.browser.min.js`);
    assert.equal(html.includes('agentation.bundle.js'), false, `${label} must exclude dev-only agentation.bundle.js in production`);
    assert.match(html, /href="\.\/assets\/style\.[a-f0-9]{8}\.css"/, `${label} must link content-hashed CSS`);
    assert.match(html, /src="\.\/assets\/data\/chapters\.[a-f0-9]{8}\.js"/, `${label} must load external chapters bundle`);
    assert.match(html, /src="\.\/assets\/boot\.[a-f0-9]{8}\.js"/, `${label} must load external boot loader`);
    assert.equal(/<script(?![^>]*\bsrc=)/i.test(html), false, `${label} must contain zero inline <script> tags for strict CSP`);
    assert.equal((html.match(/<\/html>/gi) || []).length, 1, `${label} must have exactly 1 closing </html> tag`);
    assert.equal((html.match(/<\/body>/gi) || []).length, 1, `${label} must have exactly 1 closing </body> tag`);
  }

  // Verify hardened CSP (no unsafe-eval / unsafe-inline in script-src) and immutable /assets/ caching
  const globalHeaders = vercelCfg.headers.find(h => h.source === '/(.*)')?.headers || [];
  const csp = globalHeaders.find(h => h.key === 'Content-Security-Policy')?.value || '';
  const scriptSrcMatch = csp.match(/script-src[^;]+/);
  assert.ok(scriptSrcMatch, 'vercel.json must define script-src in CSP');
  assert.equal(scriptSrcMatch[0].includes('unsafe-inline'), false, 'CSP script-src must not allow unsafe-inline');
  assert.equal(scriptSrcMatch[0].includes('unsafe-eval'), false, 'CSP script-src must not allow unsafe-eval');
  assert.equal(csp.includes("frame-ancestors 'none'"), true, 'CSP must include frame-ancestors none');
  const assetsHeaders = vercelCfg.headers.find(h => h.source === '/assets/(.*)')?.headers || [];
  assert.match(assetsHeaders[0]?.value || '', /immutable/, 'vercel.json must cache /assets/* as immutable');

  // Verify Firestore schema/path restrictions
  assert.equal(firestoreRules.includes('match /users/{userId}/profile/state'), true);
  assert.equal(firestoreRules.includes('match /users/{userId}/modules/{moduleId}'), true);
  assert.equal(firestoreRules.includes('notes_chunks/{chunkId}'), true);

  // Verify copied offline vendor files, PNG PWA icons, SEO files & absence of dev Agentation in dist/
  assert.equal(fs.existsSync(path.join(ROOT_DIR, 'dist', 'agentation.bundle.js')), false, 'dist/ must not ship agentation.bundle.js in prod');
  for (const relPath of [
    'vendor/lucide.min.js',
    'vendor/confetti.browser.min.js',
    'dist/vendor/lucide.min.js',
    'dist/vendor/confetti.browser.min.js',
    'robots.txt',
    'sitemap.xml',
    'dist/robots.txt',
    'dist/sitemap.xml',
    'icon-192.png',
    'icon-512.png',
    'icon-maskable-512.png',
    'apple-touch-icon.png',
    'dist/icon-192.png',
    'dist/icon-512.png',
    'dist/icon-maskable-512.png',
    'dist/apple-touch-icon.png'
  ]) {
    const abs = path.join(ROOT_DIR, relPath);
    assert.equal(fs.existsSync(abs), true, `Missing offline asset: ${relPath}`);
    assert.ok(fs.statSync(abs).size > 50, `Expected non-empty asset file: ${relPath}`);
  }

  // Verify PWA <head> tags, accessible viewport, and manifest completeness
  assert.equal(templateHtml.includes('<link rel="manifest" href="./manifest.json">'), true, 'template.html must link manifest.json');
  assert.equal(templateHtml.includes('icon-192.png'), true, 'template.html must reference PNG icon');
  assert.equal(templateHtml.includes('apple-touch-icon.png'), true, 'template.html must reference apple-touch-icon.png');
  assert.equal(templateHtml.includes('viewport-fit=cover'), true, 'viewport must declare viewport-fit=cover');
  assert.equal(/user-scalable\s*=\s*no|maximum-scale\s*=\s*1/i.test(templateHtml), false, 'viewport must allow pinch-to-zoom');
  assert.equal(manifest.icons.some(i => i.type === 'image/png' && i.purpose === 'maskable'), true, 'manifest.json must include a PNG maskable icon');
  assert.ok(Array.isArray(manifest.shortcuts) && manifest.shortcuts.length >= 3, 'manifest.json must declare app shortcuts');

  // Verify Service Worker version parity, hashed asset precaching, Cache-First /assets/, and /api/ bypass
  assert.equal(swJs.includes(`const CACHE_NAME = 'pedia-drill-v${pkg.version}';`), true, `sw.js CACHE_NAME must match package.json v${pkg.version}`);
  assert.equal(swJs.includes('./agentation.bundle.js'), false, 'sw.js must not precache dev-only agentation.bundle.js in prod');
  assert.equal(swJs.includes('./vendor/lucide.min.js'), true);
  assert.equal(swJs.includes('./vendor/confetti.browser.min.js'), true);
  assert.equal(swJs.includes('./icon-192.png'), true);
  assert.equal(swJs.includes("startsWith('/assets/')"), true, 'sw.js must serve /assets/ via Cache-First');
  assert.equal(swJs.includes("startsWith('/api/')"), true, 'sw.js must bypass /api/ endpoints');
});

test('Views & sources enforce XSS hygiene (0 inline onclick in views), scoped Lucide icons, new modals, and light theme CSS', () => {
  const templateHtml = fs.readFileSync(path.join(ROOT_DIR, 'template.html'), 'utf8');
  const styleCss = fs.readFileSync(path.join(ROOT_DIR, 'src', 'style.css'), 'utf8');

  // New modals & light theme tokens must be wired
  for (const modalId of ['modal-search-bank', 'modal-exam-sim', 'modal-shortcuts']) {
    assert.equal(templateHtml.includes(`id="${modalId}"`), true, `template.html must define #${modalId}`);
  }
  assert.equal(styleCss.includes('[data-theme="light"]'), true, 'src/style.css must define [data-theme="light"] tokens');
  assert.equal(templateHtml.includes('[data-theme="light"]'), true, 'template.html synced styles must include [data-theme="light"]');

  // Zero inline onclick="..." attributes inside JS view templates
  const viewFiles = collectJsFiles(path.join(ROOT_DIR, 'src', 'views'));
  for (const file of viewFiles) {
    const src = fs.readFileSync(file, 'utf8');
    const rel = path.relative(ROOT_DIR, file);
    assert.equal(/\bonclick\s*=\s*["']/.test(src), false, `${rel} must not inject inline onclick="..." attributes`);
  }

  // Zero unscoped refreshLucide() full-DOM scans across src/ (excluding bundle & data)
  const srcFiles = [
    ...collectJsFiles(path.join(ROOT_DIR, 'src', 'views')),
    ...collectJsFiles(path.join(ROOT_DIR, 'src', 'utils')),
    ...collectJsFiles(path.join(ROOT_DIR, 'src', 'state')),
    ...collectJsFiles(path.join(ROOT_DIR, 'src', 'services')),
    path.join(ROOT_DIR, 'src', 'app.js')
  ];
  for (const file of srcFiles) {
    const src = fs.readFileSync(file, 'utf8');
    const rel = path.relative(ROOT_DIR, file);
    assert.equal(/\brefreshLucide\s*\(\s*\)/.test(src), false, `${rel} must scope every refreshLucide(container) call`);
  }
});

test('Unified bundle initializes cleanly in a simulated browser DOM and handles Capacitor hardware back button navigation', () => {
  const bundleCode = fs.readFileSync(path.join(ROOT_DIR, 'src', 'app.bundle.js'), 'utf8');
  const { sandbox, elementsById, getBackHandler } = buildMockBrowserContext();

  vm.createContext(sandbox);
  assert.doesNotThrow(() => {
    vm.runInContext(bundleCode, sandbox, { filename: 'app.bundle.js' });
  });

  assert.ok(sandbox.window.geminiService, 'window.geminiService should be exposed');
  assert.equal(typeof sandbox.window.openMediaLightbox, 'function');
  assert.equal(typeof sandbox.window.loadMoreNotebookNotes, 'function');

  // Hardware back button listener should be bound and walk overlay -> modal -> view -> exitApp
  const backHandler = getBackHandler();
  assert.equal(typeof backHandler, 'function', 'Capacitor backButton handler must be registered');

  // 1) Back closes an open settings modal first
  elementsById.get('modal-settings').style.display = 'flex';
  backHandler();
  assert.equal(elementsById.get('modal-settings').style.display, 'none');
  assert.equal(sandbox.Capacitor.Plugins.App.exitAppCalled, false);

  // 2) Navigate to Arena and press Back -> returns to Dashboard instead of exiting
  elementsById.get('btn-start-random').onclick();
  assert.equal(elementsById.get('view-arena').style.display, 'flex');
  backHandler();
  assert.equal(elementsById.get('view-dashboard').style.display, 'flex');
  assert.equal(sandbox.Capacitor.Plugins.App.exitAppCalled, false);

  // 3) Back on clean Dashboard calls exitApp()
  backHandler();
  assert.equal(sandbox.Capacitor.Plugins.App.exitAppCalled, true);
});

test('Notebook progressive pagination renders 30 cards initially and loads next batch on demand', async () => {
  const { sandbox, elementsById } = buildMockBrowserContext();
  // Provide globals expected by ES modules in Node test context
  globalThis.document = sandbox.document;
  globalThis.localStorage = sandbox.localStorage;
  globalThis.window = sandbox.window;

  const { appState, queueEngine } = await import('../src/state/appState.js');
  const { renderNotebookUI, NOTEBOOK_PAGE_SIZE } = await import('../src/views/notebookView.js');

  appState.allQuestions = sandbox.PEDIA_QUESTIONS;
  appState.questionsMap = new Map(sandbox.PEDIA_QUESTIONS.map(q => [q.uid, q]));
  queueEngine.setQuestions(sandbox.PEDIA_QUESTIONS, sandbox.PEDIA_CHAPTERS);

  // Seed 45 distinct reasoning notes
  const seeded = [];
  for (let i = 1; i <= 45; i++) {
    seeded.push({
      id: `note_${i}`,
      questionUid: `q_test_${i}`,
      questionText: `Question test ${i}`,
      chapterTitle: 'Néonatologie',
      options: [{ letter: 'A', text: 'Réponse A', is_correct: true }],
      userAnswer: 'B',
      userAnswerLetters: ['B'],
      correctAnswer: 'A. Réponse A',
      reasoningNote: `Analyse clinique détaillée ${i}`,
      timestamp: Date.now() - i * 1000
    });
  }
  localStorage.setItem('pedia_drill_reasoning_notes_v1', JSON.stringify(seeded));

  renderNotebookUI('');
  const listContainer = elementsById.get('notebook-notes-list');
  // In chapter mode: 1 chapter group + 1 pagination wrapper
  const paginationWrap = listContainer.children.find(c => c.className.includes('notebook-pagination-wrap'));
  assert.ok(paginationWrap, 'Pagination button wrapper should be rendered when notes > 30');
  assert.ok(paginationWrap.innerHTML.includes(`30/45`), `Expected 30/45 indicator, got: ${paginationWrap.innerHTML}`);
  assert.equal(NOTEBOOK_PAGE_SIZE, 30);

  // Click load more -> should show all 45 without pagination wrapper
  sandbox.window.loadMoreNotebookNotes();
  const afterWrap = listContainer.children.find(c => c.className.includes('notebook-pagination-wrap'));
  assert.equal(afterWrap, undefined, 'Pagination button should disappear once all 45 items are loaded');
});

test('Clinical case UI displays uncleaned questions counter over total case questions next to start button', async () => {
  const { sandbox, elementsById } = buildMockBrowserContext();
  globalThis.document = sandbox.document;
  globalThis.localStorage = sandbox.localStorage;
  globalThis.window = sandbox.window;

  const { appState, queueEngine } = await import('../src/state/appState.js');
  const { updateClinicalCaseUI, updateClinicalUncleanedBadge } = await import('../src/views/clinicalCaseView.js');

  const caseQuestions = [
    { uid: 'case_1_1', id: '1.1', chapterId: 'neonat', clinical_case: 'Nouveau-né ictérique à J2.', question: 'Q1' },
    { uid: 'case_1_2', id: '1.2', chapterId: 'neonat', clinical_case: 'Nouveau-né ictérique à J2.', question: 'Q2' },
    { uid: 'case_1_3', id: '1.3', chapterId: 'neonat', clinical_case: 'Nouveau-né ictérique à J2.', question: 'Q3' }
  ];
  const isolatedQ = { uid: 'q_iso', id: '99', chapterId: 'neonat', clinical_case: null, question: 'Isolée' };

  appState.allQuestions = [...caseQuestions, isolatedQ];
  appState.isClinicalRunActive = false;
  queueEngine.stats = {};

  // 1) Initial: 3/3 not yet cleaned
  updateClinicalCaseUI(caseQuestions[0]);
  const badge = elementsById.get('clinical-uncleaned-badge');
  const badgeText = elementsById.get('clinical-uncleaned-text');
  assert.equal(elementsById.get('btn-start-clinical-case').style.display, 'inline-flex');
  assert.equal(badge.style.display, 'inline-flex');
  assert.equal(badgeText.textContent, '3/3 à nettoyer');
  assert.equal(badge.classList.contains('is-all-cleaned'), false);

  // 2) One question cleaned -> 2/3
  queueEngine.stats['case_1_1'] = { target: 3, current: 3, mistakes: 0, done: true };
  updateClinicalUncleanedBadge(caseQuestions[0]);
  assert.equal(badgeText.textContent, '2/3 à nettoyer');
  assert.equal(badge.classList.contains('is-all-cleaned'), false);

  // 3) All cleaned -> 0/3 + is-all-cleaned class
  queueEngine.stats['case_1_2'] = { target: 3, current: 3, mistakes: 0, done: true };
  queueEngine.stats['case_1_3'] = { target: 3, current: 3, mistakes: 0, done: true };
  updateClinicalCaseUI(caseQuestions[0]);
  assert.equal(badgeText.textContent, '0/3 à nettoyer');
  assert.equal(badge.classList.contains('is-all-cleaned'), true);

  // 4) Hidden during active clinical run
  appState.isClinicalRunActive = true;
  updateClinicalCaseUI(caseQuestions[0]);
  assert.equal(badge.style.display, 'none');

  // 5) Hidden for non-clinical questions
  appState.isClinicalRunActive = false;
  updateClinicalCaseUI(isolatedQ);
  assert.equal(badge.style.display, 'none');
});

test('Clinical case run can be quit cleanly via confirm modal after answering the first sub-question', async () => {
  const bundleCode = fs.readFileSync(path.join(ROOT_DIR, 'src', 'app.bundle.js'), 'utf8');
  const { sandbox, elementsById, getWindowKeydownHandler } = buildMockBrowserContext();

  const caseQuestions = [
    {
      uid: 'case_quit_1',
      id: '10.1',
      chapterId: 'neonat',
      chapterTitle: 'Néonatologie',
      clinical_case: 'Nouveau-né présentant une détresse respiratoire.',
      question: 'Première question du cas ?',
      type: 'QCU',
      options: [
        { id: 'opt_a', letter: 'A', text: 'Réponse A', is_correct: true },
        { id: 'opt_b', letter: 'B', text: 'Réponse B', is_correct: false }
      ]
    },
    {
      uid: 'case_quit_2',
      id: '10.2',
      chapterId: 'neonat',
      chapterTitle: 'Néonatologie',
      clinical_case: 'Nouveau-né présentant une détresse respiratoire.',
      question: 'Deuxième question du cas ?',
      type: 'QCU',
      options: [
        { id: 'opt_c', letter: 'A', text: 'Réponse C', is_correct: true },
        { id: 'opt_d', letter: 'B', text: 'Réponse D', is_correct: false }
      ]
    }
  ];
  sandbox.PEDIA_QUESTIONS = caseQuestions;
  sandbox.window.PEDIA_QUESTIONS = caseQuestions;
  sandbox.PEDIA_CHAPTERS = [{ id: 'neonat', title: 'Néonatologie' }];
  sandbox.window.PEDIA_CHAPTERS = sandbox.PEDIA_CHAPTERS;

  vm.createContext(sandbox);
  vm.runInContext(bundleCode, sandbox, { filename: 'app.bundle.js' });

  // Launch arena on Q1 of the clinical case
  elementsById.get('btn-start-random').onclick();
  assert.equal(elementsById.get('view-arena').style.display, 'flex');

  // Start full clinical case run
  sandbox.window.startClinicalCaseRun();
  assert.equal(elementsById.get('arena-clinical-run-bar').style.display, 'flex');

  // Select an option on Q1 and submit/verify Q1
  const optsContainer = elementsById.get('arena-options-container');
  const firstOptEl = optsContainer.children[0];
  assert.ok(firstOptEl, 'First option should be rendered');
  sandbox.document.querySelectorAll = (sel) => {
    if (sel === '.option-item.selected' || sel === '.option-item') return [firstOptEl];
    return [];
  };
  firstOptEl.click();
  await elementsById.get('btn-submit-answer').onclick();

  assert.equal(optsContainer.classList.contains('is-answered-readonly'), true);

  // Click Quitter -> opens confirm modal; confirming exits the clinical run cleanly
  const quitPromise = sandbox.window.quitClinicalCaseRun();
  const confirmModal = elementsById.get('modal-app-confirm');
  assert.equal(confirmModal.style.display, 'flex');

  elementsById.get('btn-confirm-modal-ok').onclick();
  await quitPromise;

  assert.equal(confirmModal.style.display, 'none');
  assert.equal(elementsById.get('arena-clinical-run-bar').style.display, 'none');
  assert.equal(optsContainer.classList.contains('is-answered-readonly'), false);

  // Confirm modal markup must use styled .modal-content, ARIA dialog semantics, and CSS top-layer z-index
  const templateHtml = fs.readFileSync(path.join(ROOT_DIR, 'template.html'), 'utf8');
  const styleCss = fs.readFileSync(path.join(ROOT_DIR, 'src', 'style.css'), 'utf8');
  assert.equal(templateHtml.includes('id="modal-app-confirm" role="dialog" aria-modal="true"'), true);
  assert.equal(templateHtml.includes('<div class="modal-content confirm-modal-card">'), true);
  assert.equal(styleCss.includes('#modal-app-confirm'), true);
});

test('Notebook separates notes & mistakes strictly per module and renders module navigation buttons', async () => {
  const templateHtml = fs.readFileSync(path.join(ROOT_DIR, 'template.html'), 'utf8');
  assert.equal(templateHtml.includes('id="notebook-module-nav"'), true, 'template.html must expose #notebook-module-nav');

  const { sandbox, elementsById } = buildMockBrowserContext();
  globalThis.document = sandbox.document;
  globalThis.localStorage = sandbox.localStorage;
  globalThis.window = sandbox.window;

  const { setActiveModuleId } = await import('../src/services/moduleCatalog.js');
  const { appState, queueEngine } = await import('../src/state/appState.js');
  const { renderNotebookUI } = await import('../src/views/notebookView.js');

  // Seed mixed notes in both storages + mistakes in both modules
  localStorage.setItem('pedia_drill_reasoning_notes_v1', JSON.stringify([
    { id: 'np1', questionUid: 'ch_1_1', reasoningNote: 'Note pediatrie 1', timestamp: 2000 },
    { id: 'np_stray', questionUid: 'psy_ch_1_1', reasoningNote: 'Stray psy note', timestamp: 1500 }
  ]));
  localStorage.setItem('mod_psychiatrie_reasoning_notes', JSON.stringify([
    { id: 'ns1', questionUid: 'psy_ch_1_1', reasoningNote: 'Note psychiatrie 1', timestamp: 3000 },
    { id: 'ns_stray', questionUid: 'ch_1_1', reasoningNote: 'Stray pedia note', timestamp: 1000 }
  ]));
  localStorage.setItem('pedia_drill_state_v1', JSON.stringify({
    stats: { 'ch_1_1': { target: 5, current: 0, mistakes: 2, done: false } },
    queue: ['ch_1_1']
  }));
  localStorage.setItem('mod_psychiatrie_drill_state', JSON.stringify({
    stats: { 'psy_ch_1_1': { target: 6, current: 0, mistakes: 3, done: false } },
    queue: ['psy_ch_1_1']
  }));

  // 1) Active module: Pédiatrie -> only Pédiatrie note & 2 fautes appear
  setActiveModuleId('pediatrie');
  appState.allQuestions = sandbox.PEDIA_QUESTIONS;
  appState.allChapters = sandbox.PEDIA_CHAPTERS;
  appState.questionsMap = new Map(sandbox.PEDIA_QUESTIONS.map(q => [q.uid, q]));
  queueEngine.allQuestions = sandbox.PEDIA_QUESTIONS;
  queueEngine.chapters = sandbox.PEDIA_CHAPTERS;
  queueEngine.questionsMap = appState.questionsMap;
  queueEngine.loadState();

  renderNotebookUI('');
  const listEl = elementsById.get('notebook-notes-list');
  const summaryEl = elementsById.get('notebook-summary-bar');
  const navEl = elementsById.get('notebook-module-nav');

  const renderedPediaHtml = listEl.children.map(c => c.innerHTML).join('\n');
  assert.equal(renderedPediaHtml.includes('Note pediatrie 1'), true, 'Pedia note must appear in pediatrie mode');
  assert.equal(renderedPediaHtml.includes('Stray psy note'), false, 'Stray psy note must NOT appear in pediatrie mode');
  assert.equal(summaryEl.innerHTML.includes('Pédiatrie'), true);
  assert.equal(summaryEl.innerHTML.includes('2</strong> faute'), true, 'Only pediatrie mistakes (2) should appear');
  assert.equal(navEl.innerHTML.includes('data-notebook-module="pediatrie"'), true);
  assert.equal(navEl.innerHTML.includes('data-notebook-module="psychiatrie"'), true);
  assert.equal(navEl.innerHTML.includes('btn-notebook-cycle-module'), true);

  // 2) Active module: Psychiatrie -> only Psychiatrie note & 3 fautes appear
  setActiveModuleId('psychiatrie');
  appState.allQuestions = sandbox.PSY_QUESTIONS;
  appState.allChapters = sandbox.PSY_CHAPTERS;
  appState.questionsMap = new Map(sandbox.PSY_QUESTIONS.map(q => [q.uid, q]));
  queueEngine.switchModule(sandbox.PSY_QUESTIONS, sandbox.PSY_CHAPTERS);

  renderNotebookUI('');
  const renderedPsyHtml = listEl.children.map(c => c.innerHTML).join('\n');
  assert.equal(renderedPsyHtml.includes('Note psychiatrie 1'), true, 'Psy note must appear in psychiatrie mode');
  assert.equal(renderedPsyHtml.includes('Stray pedia note'), false, 'Stray pedia note must NOT appear in psychiatrie mode');
  assert.equal(summaryEl.innerHTML.includes('Psychiatrie'), true);
  assert.equal(summaryEl.innerHTML.includes('3</strong> faute'), true, 'Only psychiatrie mistakes (3) should appear');
});

test('Clicking clinical-uncleaned-badge launches run on uncleaned questions while showing cleaned ones read-only', async () => {
  const templateHtml = fs.readFileSync(path.join(ROOT_DIR, 'template.html'), 'utf8');
  assert.equal(
    templateHtml.includes('<button type="button" class="clinical-uncleaned-badge" id="clinical-uncleaned-badge" onclick="window.startClinicalUncleanedRun()"'),
    true,
    'template.html must expose clickable #clinical-uncleaned-badge button'
  );

  const bundleCode = fs.readFileSync(path.join(ROOT_DIR, 'src', 'app.bundle.js'), 'utf8');
  const { sandbox, elementsById, getWindowKeydownHandler } = buildMockBrowserContext();

  const caseQuestions = [
    {
      uid: 'unc_q1',
      id: '20.1',
      chapterId: 'neonat',
      chapterTitle: 'Néonatologie',
      clinical_case: 'Enfant présentant une fièvre prolongée.',
      question: 'Question 1 déjà nettoyée ?',
      explanation: 'Explication Q1',
      options: [
        { id: 'u1a', letter: 'A', text: 'Juste 1', is_correct: true },
        { id: 'u1b', letter: 'B', text: 'Faux 1', is_correct: false }
      ]
    },
    {
      uid: 'unc_q2',
      id: '20.2',
      chapterId: 'neonat',
      chapterTitle: 'Néonatologie',
      clinical_case: 'Enfant présentant une fièvre prolongée.',
      question: 'Question 2 à nettoyer ?',
      explanation: 'Explication Q2',
      options: [
        { id: 'u2a', letter: 'A', text: 'Juste 2', is_correct: true },
        { id: 'u2b', letter: 'B', text: 'Faux 2', is_correct: false }
      ]
    },
    {
      uid: 'unc_q3',
      id: '20.3',
      chapterId: 'neonat',
      chapterTitle: 'Néonatologie',
      clinical_case: 'Enfant présentant une fièvre prolongée.',
      question: 'Question 3 déjà nettoyée (CROQ) ?',
      is_croq: true,
      croq_answer: 'Paracétamol',
      explanation: 'Explication Q3'
    },
    {
      uid: 'unc_q4',
      id: '20.4',
      chapterId: 'neonat',
      chapterTitle: 'Néonatologie',
      clinical_case: 'Enfant présentant une fièvre prolongée.',
      question: 'Question 4 à nettoyer ?',
      explanation: 'Explication Q4',
      options: [
        { id: 'u4a', letter: 'A', text: 'Juste 4', is_correct: true },
        { id: 'u4b', letter: 'B', text: 'Faux 4', is_correct: false }
      ]
    }
  ];

  sandbox.PEDIA_QUESTIONS = caseQuestions;
  sandbox.window.PEDIA_QUESTIONS = caseQuestions;
  sandbox.PEDIA_CHAPTERS = [{ id: 'neonat', title: 'Néonatologie' }];
  sandbox.window.PEDIA_CHAPTERS = sandbox.PEDIA_CHAPTERS;

  sandbox.localStorage.setItem('pedia_clinical_case_mode', 'sequential');
  sandbox.localStorage.setItem('pedia_drill_state_v1', JSON.stringify({
    stats: {
      unc_q1: { target: 3, current: 3, mistakes: 0, done: true },
      unc_q2: { target: 3, current: 1, mistakes: 0, done: false },
      unc_q3: { target: 3, current: 3, mistakes: 0, done: true },
      unc_q4: { target: 3, current: 0, mistakes: 0, done: false }
    },
    queue: ['unc_q2', 'unc_q4'],
    cursor: 0,
    selectedChapterIds: [],
    totalMistakesCount: 0
  }));

  vm.createContext(sandbox);
  vm.runInContext(bundleCode, sandbox, { filename: 'app.bundle.js' });

  // Launch arena on Q2 (1st uncleaned question)
  elementsById.get('btn-start-random').onclick();
  assert.equal(elementsById.get('clinical-uncleaned-text').textContent, '2/4 à nettoyer');

  // Trigger run on uncleaned questions only
  sandbox.window.startClinicalUncleanedRun();

  assert.equal(elementsById.get('arena-clinical-run-bar').style.display, 'flex');
  assert.equal(elementsById.get('clinical-run-title-text').textContent.includes('2 Q à nettoyer / 4'), true);
  assert.equal(elementsById.get('clinical-run-step-counter').textContent, 'Question 2 / 4');

  // Keyboard ArrowLeft / ArrowRight must navigate between sub-questions after startClinicalUncleanedRun()
  const keydownHandler = getWindowKeydownHandler();
  assert.equal(typeof keydownHandler, 'function');
  keydownHandler({ key: 'ArrowLeft', preventDefault() {}, ctrlKey: false, metaKey: false, altKey: false });
  assert.equal(elementsById.get('clinical-run-step-counter').textContent, 'Question 1 / 4 • Déjà nettoyée');
  assert.equal(elementsById.get('arena-options-container').classList.contains('is-answered-readonly'), true);
  assert.equal(elementsById.get('arena-explanation-text').innerHTML.includes('déjà nettoyée'), true);
  keydownHandler({ key: 'ArrowRight', preventDefault() {}, ctrlKey: false, metaKey: false, altKey: false });
  assert.equal(elementsById.get('clinical-run-step-counter').textContent, 'Question 2 / 4');

  // Navigate back 1 step to Q1 (already cleaned) -> locked & explanation shown
  sandbox.window.navClinicalSequentialStep(-1);
  assert.equal(elementsById.get('clinical-run-step-counter').textContent, 'Question 1 / 4 • Déjà nettoyée');
  assert.equal(elementsById.get('arena-options-container').classList.contains('is-answered-readonly'), true);
  assert.equal(elementsById.get('arena-explanation-text').innerHTML.includes('déjà nettoyée'), true);

  // Switch to scroll mode -> all 4 cards shown, cleaned cards read-only, toggle blocked on cleaned card
  sandbox.window.switchClinicalRunMode('scroll');
  const scrollHtml = elementsById.get('arena-clinical-scroll-container').innerHTML;
  assert.equal(scrollHtml.includes('is-pre-cleaned'), true);
  assert.equal(scrollHtml.includes('Déjà nettoyée'), true);
  assert.equal(scrollHtml.includes('Paracétamol'), true);
  assert.equal(scrollHtml.includes('Valider les 2 question(s) à nettoyer'), true);

  // Trying to toggle option on pre-cleaned unc_q1 must be ignored
  sandbox.window.toggleClinicalScrollOption(0, 'B');
  assert.equal(elementsById.get('clinical-run-step-counter').textContent, '0 / 2 à nettoyer répondue(s)');

  // Answer unc_q2 correctly and unc_q4 incorrectly -> failure only affects unc_q2 & unc_q4
  sandbox.window.toggleClinicalScrollOption(1, 'A');
  sandbox.window.toggleClinicalScrollOption(3, 'B');
  await sandbox.window.validateAllClinicalSubQuestions();

  const savedAfterFail = JSON.parse(sandbox.localStorage.getItem('pedia_drill_state_v1'));
  assert.equal(savedAfterFail.stats.unc_q1.done, true);
  assert.equal(savedAfterFail.stats.unc_q3.done, true);
  assert.equal(savedAfterFail.queue.includes('unc_q1'), false);
  assert.equal(savedAfterFail.queue.includes('unc_q3'), false);
  assert.equal(savedAfterFail.stats.unc_q4.mistakes, 1);
  assert.equal(savedAfterFail.stats.unc_q2.current, 1, 'Strict rule: unc_q2 is not credited when unc_q4 fails');
  assert.equal(elementsById.get('clinical-verdict-title').textContent.includes('1/2'), true);

  // Close summary modal and re-run uncleaned questions with 100% success
  sandbox.window.closeClinicalCaseSummaryModal();
  sandbox.window.startClinicalUncleanedRun();
  sandbox.window.toggleClinicalScrollOption(1, 'A');
  sandbox.window.toggleClinicalScrollOption(3, 'A');
  await sandbox.window.validateAllClinicalSubQuestions();

  const savedAfterSuccess = JSON.parse(sandbox.localStorage.getItem('pedia_drill_state_v1'));
  assert.equal(savedAfterSuccess.stats.unc_q2.current, 2);
  assert.equal(savedAfterSuccess.stats.unc_q4.current, 1);
  assert.equal(savedAfterSuccess.stats.unc_q1.current, 3);
  assert.equal(savedAfterSuccess.stats.unc_q3.current, 3);
  assert.equal(elementsById.get('clinical-verdict-title').textContent.includes('Questions à nettoyer 100% Validées ! (2/2)'), true);
  assert.equal(elementsById.get('clinical-verdict-desc').textContent.includes('2 déjà nettoyée(s)'), true);
});
