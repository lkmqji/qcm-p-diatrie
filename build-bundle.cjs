const fs = require('fs');
const path = require('path');

const isDevMode = process.argv.includes('--dev') || process.env.PEDIA_DEV === '1';
const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf8'));
const appVersion = pkg.version || '1.0.0';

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

// 3. Assemble index.html directly from src/data datasets (single clean closing </body></html>)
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

const devToolbarHtml = `\n  <!-- Agentation Visual Feedback & UI Annotation Toolbar (Local/Opt-in only to avoid prod CSP errors) -->\n  <script>(function(){try{if(/^(localhost|127\\.0\\.0\\.1)$/i.test(window.location.hostname)||/[?&]agentation=1\\b/.test(window.location.search)){var s=document.createElement('script');s.src='agentation.bundle.js';document.body.appendChild(s);}}catch(_){}})();</script>`;

const baseTemplateHtml = templateHtml.replace(/<\/body>[\s\S]*?<\/html>\s*$/i, '');

const updatedIndex = `${baseTemplateHtml}
  <script>
${pediaChaptersJs}
  </script>

  <script>
${pediaQuestionsJs}
  </script>

  ${psyChaptersJs ? `<script>\n${psyChaptersJs}\n  </script>` : ''}

  ${psyQuestionsJs ? `<script>\n${psyQuestionsJs}\n  </script>` : ''}

  ${gynecoChaptersJs ? `<script>\n${gynecoChaptersJs}\n  </script>` : ''}

  ${gynecoQuestionsJs ? `<script>\n${gynecoQuestionsJs}\n  </script>` : ''}

  <script>
${bundle}
  </script>${devToolbarHtml}
</body>
</html>
`;

fs.writeFileSync(path.join(__dirname, 'index.html'), updatedIndex, 'utf8');
console.log(`[bundle] index.html updated successfully (${updatedIndex.length} bytes, mode=${isDevMode ? 'dev' : 'prod'})`);

// 4. Auto-sync Service Worker CACHE_NAME with package.json version before copying to dist/
const swPath = path.join(__dirname, 'sw.js');
if (fs.existsSync(swPath)) {
  const swRaw = fs.readFileSync(swPath, 'utf8');
  const expectedCacheName = `pedia-drill-v${appVersion}`;
  const swUpdated = swRaw.replace(
    /const CACHE_NAME\s*=\s*['"][^'"]+['"];/,
    () => `const CACHE_NAME = '${expectedCacheName}';`
  );
  if (swUpdated !== swRaw) {
    fs.writeFileSync(swPath, swUpdated, 'utf8');
    console.log(`[bundle] sw.js CACHE_NAME synced to '${expectedCacheName}'`);
  }
}

// 5. Update vendor/ and dist/ directory
const { buildDist } = require('./build.cjs');
buildDist({ isDev: isDevMode });
