const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { buildDist, compactJsSafely, minifyCssSafely } = require('./build.cjs');

const isDevMode = process.argv.includes('--dev') || process.env.PEDIA_DEV === '1';
const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf8'));
const appVersion = pkg.version || '1.0.0';

function shortHash(content) {
  return crypto.createHash('sha256').update(content).digest('hex').slice(0, 8);
}

// 1. Synchronize template.html CSS with src/style.css (safe function replacer against $& / $$)
const cssContent = fs.readFileSync(path.join(__dirname, 'src', 'style.css'), 'utf8');
const templatePath = path.join(__dirname, 'template.html');
const rawTemplateHtml = fs.readFileSync(templatePath, 'utf8');

const templateHtml = rawTemplateHtml.replace(
  /<style>[\s\S]*?<\/style>/,
  () => `<style>\n${cssContent}\n</style>`
);

if (templateHtml !== rawTemplateHtml) {
  fs.writeFileSync(templatePath, templateHtml, 'utf8');
  console.log('[bundle] template.html synchronized with src/style.css');
} else {
  console.log('[bundle] template.html CSS already up to date');
}

// 2. Assemble src/app.bundle.js from modular src files
function cleanModuleCode(code) {
  return code
    .replace(/import\s+[\s\S]*?from\s+['"][^'"]+['"];?\r?\n/g, '')
    .replace(/export\s+default\s+/g, '')
    .replace(/export\s+const\s+/g, 'const ')
    .replace(/export\s+let\s+/g, 'let ')
    .replace(/export\s+class\s+/g, 'class ')
    .replace(/export\s+async\s+function\s+/g, 'async function ')
    .replace(/export\s+function\s+/g, 'function ')
    .replace(/export\s*\{[^}]*\};?/g, '');
}

const orderedSourceFiles = [
  ['src', 'services', 'moduleCatalog.js'],
  ['src', 'services', 'storageScope.js'],
  ['src', 'services', 'translateService.js'],
  ['src', 'services', 'gemini.js'],
  ['src', 'services', 'queueEngine.js'],
  ['src', 'services', 'notebookExport.js'],
  ['src', 'services', 'studyTracker.js'],
  ['src', 'services', 'lessonTracker.js'],
  ['src', 'services', 'firebaseSyncService.js'],
  ['src', 'services', 'updateService.js'],
  ['src', 'utils', 'formatters.js'],
  ['src', 'utils', 'uiDialogs.js'],
  ['src', 'state', 'appState.js'],
  ['src', 'utils', 'selectionTranslator.js'],
  ['src', 'utils', 'quickGestures.js'],
  ['src', 'views', 'dashboardView.js'],
  ['src', 'views', 'clinicalCaseView.js'],
  ['src', 'views', 'arenaView.js'],
  ['src', 'views', 'notebookView.js'],
  ['src', 'views', 'statsView.js'],
  ['src', 'views', 'lessonView.js'],
  ['src', 'views', 'searchBankView.js'],
  ['src', 'views', 'examSimView.js'],
  ['src', 'app.js']
];

const optionalFiles = new Set([
  'src/views/searchBankView.js',
  'src/views/examSimView.js'
]);

const cleanedParts = [];
for (const segments of orderedSourceFiles) {
  const rel = segments.join('/');
  const fullPath = path.join(__dirname, ...segments);
  if (!fs.existsSync(fullPath)) {
    if (optionalFiles.has(rel)) {
      console.log(`[bundle] Skipping optional view not yet present: ${rel}`);
      continue;
    }
    console.error(`[bundle] Error: missing required source file ${rel}`);
    process.exit(1);
  }
  const raw = fs.readFileSync(fullPath, 'utf8');
  cleanedParts.push(`// --- ${rel} ---\n${cleanModuleCode(raw)}`);
}

const bundle = `// ==========================================
// PédiaDrill Unified Client Bundle (v${appVersion})
// ==========================================
(function() {
${cleanedParts.join('\n\n')}
})();
`;

fs.writeFileSync(path.join(__dirname, 'src', 'app.bundle.js'), bundle, 'utf8');
console.log(`[bundle] src/app.bundle.js created (${bundle.length} bytes)`);

// 3. Emit content-hashed, minified external assets/ (CSS, JS, lazy module datasets, boot loader)
const assetsDir = path.join(__dirname, 'assets');
const dataAssetsDir = path.join(assetsDir, 'data');
if (fs.existsSync(assetsDir)) {
  fs.rmSync(assetsDir, { recursive: true, force: true });
}
fs.mkdirSync(dataAssetsDir, { recursive: true });

function readDataScript(fileName, required = false) {
  const fullPath = path.join(__dirname, 'src', 'data', fileName);
  if (!fs.existsSync(fullPath)) {
    if (required) {
      console.error(`[bundle] Error: missing required dataset src/data/${fileName}`);
      process.exit(1);
    }
    return '';
  }
  return fs.readFileSync(fullPath, 'utf8');
}

const pediaChaptersJs = readDataScript('chapters.js', true);
const pediaQuestionsJs = readDataScript('questions.js', true);
const psyChaptersJs = readDataScript('psy_chapters.js', false);
const psyQuestionsJs = readDataScript('psy_questions.js', false);
const gynecoChaptersJs = readDataScript('gyneco_chapters.js', false);
const gynecoQuestionsJs = readDataScript('gyneco_questions.js', false);

// 3a. Minified CSS
const minCss = minifyCssSafely(cssContent);
const cssFileName = `style.${shortHash(minCss)}.css`;
fs.writeFileSync(path.join(assetsDir, cssFileName), minCss, 'utf8');

// 3b. Compacted App JS (validated via vm.Script)
const compactedAppJs = compactJsSafely(bundle, 'app.bundle.js');
const appFileName = `app.${shortHash(compactedAppJs)}.js`;
fs.writeFileSync(path.join(assetsDir, appFileName), compactedAppJs, 'utf8');

// 3c. Chapters bundle (~13 KB total, always loaded so catalog & stats know all chapters immediately)
const chaptersCombined = [pediaChaptersJs, psyChaptersJs, gynecoChaptersJs].filter(Boolean).join('\n');
const chaptersFileName = `chapters.${shortHash(chaptersCombined)}.js`;
fs.writeFileSync(path.join(dataAssetsDir, chaptersFileName), chaptersCombined, 'utf8');

// 3d. Lazy per-module question banks (immutable content-hashed files)
const datasetManifest = {};
function writeDatasetAsset(modId, code) {
  if (!code) return;
  const fileName = `${modId}.${shortHash(code)}.js`;
  fs.writeFileSync(path.join(dataAssetsDir, fileName), code, 'utf8');
  datasetManifest[modId] = `./assets/data/${fileName}`;
}
writeDatasetAsset('pediatrie', pediaQuestionsJs);
writeDatasetAsset('psychiatrie', psyQuestionsJs);
writeDatasetAsset('gynecologie_5', gynecoQuestionsJs);

// 3e. External boot loader (zero inline <script> in index.html -> enables strict CSP without unsafe-inline/unsafe-eval)
const bootSource = `(function() {
  var APP_SRC = ${JSON.stringify(`./assets/${appFileName}`)};
  var DATASETS = ${JSON.stringify(datasetManifest)};
  var loaded = {};
  var inflight = {};

  function normalizeMod(raw) {
    var v = String(raw || '').trim().toLowerCase();
    if (v === 'psychiatrie' || v === 'psy') return 'psychiatrie';
    if (v === 'gynecologie_5' || v === 'gyneco' || v === 'gynecologie') return 'gynecologie_5';
    return 'pediatrie';
  }

  function isModInMemory(modId) {
    if (modId === 'psychiatrie') return Array.isArray(window.PSY_QUESTIONS) && window.PSY_QUESTIONS.length > 0;
    if (modId === 'gynecologie_5') return Array.isArray(window.GYNECO_QUESTIONS) && window.GYNECO_QUESTIONS.length > 0;
    return Array.isArray(window.PEDIA_QUESTIONS) && window.PEDIA_QUESTIONS.length > 0;
  }

  function loadScript(src) {
    return new Promise(function(resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = function() { resolve(true); };
      s.onerror = function() { reject(new Error('Failed to load ' + src)); };
      document.body.appendChild(s);
    });
  }

  function ensureModuleDatasetLoaded(moduleId) {
    var modId = normalizeMod(moduleId);
    if (loaded[modId] || isModInMemory(modId)) {
      loaded[modId] = true;
      return Promise.resolve(true);
    }
    var src = DATASETS[modId];
    if (!src) return Promise.resolve(false);
    if (inflight[modId]) return inflight[modId];
    inflight[modId] = loadScript(src)
      .then(function() {
        loaded[modId] = true;
        delete inflight[modId];
        return true;
      })
      .catch(function(err) {
        delete inflight[modId];
        console.warn('[Boot] Dataset load error for ' + modId + ':', err);
        return false;
      });
    return inflight[modId];
  }

  window.ensureModuleDatasetLoaded = ensureModuleDatasetLoaded;

  function prefetchInactiveDatasets(activeMod) {
    try {
      var conn = navigator && navigator.connection;
      if (conn && conn.saveData) return;
      var others = Object.keys(DATASETS).filter(function(m) { return m !== activeMod; });
      var schedule = typeof window.requestIdleCallback === 'function'
        ? function(fn) { window.requestIdleCallback(fn, { timeout: 5000 }); }
        : function(fn) { setTimeout(fn, 3500); };
      schedule(function() {
        others.forEach(function(m) { ensureModuleDatasetLoaded(m); });
      });
    } catch (_) {}
  }

  function boot() {
    var activeMod = 'pediatrie';
    try {
      activeMod = normalizeMod(localStorage.getItem('pedia_active_module') || 'pediatrie');
    } catch (_) {}
    ensureModuleDatasetLoaded(activeMod)
      .then(function() { return loadScript(APP_SRC); })
      .then(function() { prefetchInactiveDatasets(activeMod); })
      .catch(function(err) {
        console.error('[Boot] Fatal bootstrap error:', err);
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
`;
const compactedBootJs = compactJsSafely(bootSource, 'boot.js');
const bootFileName = `boot.${shortHash(compactedBootJs)}.js`;
fs.writeFileSync(path.join(assetsDir, bootFileName), compactedBootJs, 'utf8');

// 4. Assemble lean index.html (< 140 KB, zero inline <style>, zero inline <script>)
const devToolbarHtml = isDevMode
  ? `\n  <!-- Agentation Visual Feedback & UI Annotation Toolbar (Dev Only) -->\n  <script defer src="./agentation.bundle.js"></script>`
  : '';

const baseTemplateHtml = templateHtml
  .replace(/<style>[\s\S]*?<\/style>/, () => `<link rel="stylesheet" href="./assets/${cssFileName}">`)
  .replace(/<\/body>[\s\S]*?<\/html>\s*$/i, '');

const updatedIndex = `${baseTemplateHtml}
  <script defer src="./assets/data/${chaptersFileName}"></script>
  <script defer src="./assets/${bootFileName}"></script>${devToolbarHtml}
</body>
</html>
`;

fs.writeFileSync(path.join(__dirname, 'index.html'), updatedIndex, 'utf8');
console.log(
  `[bundle] index.html updated (${updatedIndex.length} bytes, css=${cssFileName}, app=${appFileName}, boot=${bootFileName}, mode=${isDevMode ? 'dev' : 'prod'})`
);

// 5. Auto-sync Service Worker CACHE_NAME & hashed core ASSETS_TO_CACHE before copying to dist/
const swPath = path.join(__dirname, 'sw.js');
if (fs.existsSync(swPath)) {
  const swRaw = fs.readFileSync(swPath, 'utf8');
  const expectedCacheName = `pedia-drill-v${appVersion}`;
  const coreAssets = [
    './',
    './index.html',
    './manifest.json',
    './icon-192.svg',
    './icon-512.svg',
    './icon-192.png',
    './icon-512.png',
    './icon-maskable-512.png',
    './apple-touch-icon.png',
    './vendor/lucide.min.js',
    './vendor/confetti.browser.min.js',
    `./assets/${cssFileName}`,
    `./assets/${appFileName}`,
    `./assets/${bootFileName}`,
    `./assets/data/${chaptersFileName}`
  ];
  if (isDevMode) {
    coreAssets.push('./agentation.bundle.js');
  }
  const assetsLiteral = `const ASSETS_TO_CACHE = [\n${coreAssets.map((a) => `  '${a}'`).join(',\n')}\n];`;

  const swUpdated = swRaw
    .replace(/const CACHE_NAME\s*=\s*['"][^'"]+['"];/, () => `const CACHE_NAME = '${expectedCacheName}';`)
    .replace(/const ASSETS_TO_CACHE\s*=\s*\[[\s\S]*?\];/, () => assetsLiteral);

  if (swUpdated !== swRaw) {
    fs.writeFileSync(swPath, swUpdated, 'utf8');
    console.log(`[bundle] sw.js synced (CACHE_NAME='${expectedCacheName}', ${coreAssets.length} core assets)`);
  }
}

// 6. Update vendor/ and dist/ directory
buildDist({ isDev: isDevMode });
