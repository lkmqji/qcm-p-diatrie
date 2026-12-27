const fs = require('fs');
const path = require('path');
const vm = require('vm');

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function copyFileSafe(srcPath, destPath, label) {
  if (!fs.existsSync(srcPath)) {
    console.warn(`[build] Warning: missing asset ${srcPath}`);
    return false;
  }
  ensureDir(path.dirname(destPath));
  fs.copyFileSync(srcPath, destPath);
  const stat = fs.statSync(destPath);
  console.log(`[build] Copied ${label} (${stat.size} bytes)`);
  return true;
}

/**
 * Safely strips JS comments and redundant indentation/blank lines while preserving
 * string literals, template literals, and newline-based ASI semantics.
 * Verifies valid JavaScript syntax via vm.Script before returning compacted output.
 */
function compactJsSafely(source, filename = 'vendor.js') {
  let out = '';
  const len = source.length;
  let i = 0;
  let state = 'code'; // 'code' | 'single' | 'double' | 'template' | 'lineComment' | 'blockComment' | 'regex'
  let inCharClass = false;
  let lastNonWs = '';

  const regexPrevTokens = new Set(['', '(', ',', '=', ':', '[', '!', '&', '|', '?', '{', '}', ';', '\n', '+', '-', '*', '%', '<', '>', '^', '~']);

  while (i < len) {
    const ch = source[i];
    const next = i + 1 < len ? source[i + 1] : '';

    if (state === 'code') {
      if (ch === '/' && next === '/') {
        state = 'lineComment';
        i += 2;
        continue;
      }
      if (ch === '/' && next === '*') {
        state = 'blockComment';
        i += 2;
        continue;
      }
      if (ch === '\'') {
        state = 'single';
        out += ch;
        lastNonWs = ch;
        i++;
        continue;
      }
      if (ch === '"') {
        state = 'double';
        out += ch;
        lastNonWs = ch;
        i++;
        continue;
      }
      if (ch === '`') {
        state = 'template';
        out += ch;
        lastNonWs = ch;
        i++;
        continue;
      }
      if (ch === '/' && regexPrevTokens.has(lastNonWs)) {
        state = 'regex';
        inCharClass = false;
        out += ch;
        lastNonWs = ch;
        i++;
        continue;
      }
      out += ch;
      if (ch !== ' ' && ch !== '\t' && ch !== '\r') {
        lastNonWs = ch;
      }
      i++;
    } else if (state === 'lineComment') {
      if (ch === '\n') {
        state = 'code';
        out += '\n';
        lastNonWs = '\n';
      }
      i++;
    } else if (state === 'blockComment') {
      if (ch === '*' && next === '/') {
        state = 'code';
        out += ' ';
        i += 2;
      } else {
        i++;
      }
    } else if (state === 'single') {
      out += ch;
      if (ch === '\\' && i + 1 < len) {
        out += next;
        i += 2;
      } else {
        if (ch === '\'') {
          state = 'code';
          lastNonWs = ch;
        }
        i++;
      }
    } else if (state === 'double') {
      out += ch;
      if (ch === '\\' && i + 1 < len) {
        out += next;
        i += 2;
      } else {
        if (ch === '"') {
          state = 'code';
          lastNonWs = ch;
        }
        i++;
      }
    } else if (state === 'template') {
      out += ch;
      if (ch === '\\' && i + 1 < len) {
        out += next;
        i += 2;
      } else {
        if (ch === '`') {
          state = 'code';
          lastNonWs = ch;
        }
        i++;
      }
    } else if (state === 'regex') {
      out += ch;
      if (ch === '\\' && i + 1 < len) {
        out += next;
        i += 2;
      } else {
        if (ch === '[') inCharClass = true;
        else if (ch === ']') inCharClass = false;
        else if (ch === '/' && !inCharClass) {
          state = 'code';
          lastNonWs = ch;
        }
        i++;
      }
    }
  }

  const compacted = out
    .split(/\r?\n/)
    .map(line => line.trim())
    .filter(Boolean)
    .join('\n') + '\n';

  try {
    new vm.Script(compacted, { filename });
    return compacted;
  } catch (err) {
    console.warn(`[build] Compact validation failed for ${filename}, falling back to original:`, err.message);
    return source;
  }
}

function minifyCssSafely(css) {
  return String(css || '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s*\r?\n\s*/g, '')
    .replace(/\s*([{}:;,])\s*/g, '$1')
    .replace(/;}/g, '}')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function copyDirClean(srcDir, destDir) {
  if (!fs.existsSync(srcDir)) return;
  if (fs.existsSync(destDir)) {
    fs.rmSync(destDir, { recursive: true, force: true });
  }
  ensureDir(destDir);
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    const dstPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDirClean(srcPath, dstPath);
    } else {
      fs.copyFileSync(srcPath, dstPath);
    }
  }
}

function writeVendorFile(content, destPath, label) {
  ensureDir(path.dirname(destPath));
  fs.writeFileSync(destPath, content, 'utf8');
  const stat = fs.statSync(destPath);
  console.log(`[build] Written ${label} (${stat.size} bytes)`);
}

function buildDist({ isDev = process.argv.includes('--dev') || process.env.PEDIA_DEV === '1' } = {}) {
  const distDir = path.join(__dirname, 'dist');
  const rootVendorDir = path.join(__dirname, 'vendor');
  const distVendorDir = path.join(distDir, 'vendor');

  ensureDir(distDir);
  ensureDir(rootVendorDir);
  ensureDir(distVendorDir);

  // 1. Sync Lucide (already pre-minified UMD)
  const lucideSrc = path.join(__dirname, 'node_modules', 'lucide', 'dist', 'umd', 'lucide.min.js');
  copyFileSafe(lucideSrc, path.join(rootVendorDir, 'lucide.min.js'), 'vendor/lucide.min.js');
  copyFileSafe(lucideSrc, path.join(distVendorDir, 'lucide.min.js'), 'dist/vendor/lucide.min.js');

  // 2. Sync Canvas-Confetti (prefer official .min.js if installed; otherwise safely compact .browser.js)
  const confettiMinSrc = path.join(__dirname, 'node_modules', 'canvas-confetti', 'dist', 'confetti.browser.min.js');
  const confettiRawSrc = path.join(__dirname, 'node_modules', 'canvas-confetti', 'dist', 'confetti.browser.js');
  if (fs.existsSync(confettiMinSrc)) {
    copyFileSafe(confettiMinSrc, path.join(rootVendorDir, 'confetti.browser.min.js'), 'vendor/confetti.browser.min.js');
    copyFileSafe(confettiMinSrc, path.join(distVendorDir, 'confetti.browser.min.js'), 'dist/vendor/confetti.browser.min.js');
  } else if (fs.existsSync(confettiRawSrc)) {
    const rawConfetti = fs.readFileSync(confettiRawSrc, 'utf8');
    const minifiedConfetti = compactJsSafely(rawConfetti, 'confetti.browser.min.js');
    writeVendorFile(minifiedConfetti, path.join(rootVendorDir, 'confetti.browser.min.js'), 'vendor/confetti.browser.min.js');
    writeVendorFile(minifiedConfetti, path.join(distVendorDir, 'confetti.browser.min.js'), 'dist/vendor/confetti.browser.min.js');
  } else {
    console.warn('[build] Warning: canvas-confetti source not found in node_modules');
  }

  // 3. Copy core PWA & web assets to dist/
  const filesToCopy = [
    'index.html',
    'manifest.json',
    'sw.js',
    'robots.txt',
    'sitemap.xml',
    'icon-192.svg',
    'icon-512.svg',
    'icon-192.png',
    'icon-512.png',
    'icon-maskable-512.png',
    'apple-touch-icon.png'
  ];

  if (isDev) {
    filesToCopy.push('agentation.bundle.js');
  } else {
    const distAgentation = path.join(distDir, 'agentation.bundle.js');
    if (fs.existsSync(distAgentation)) {
      fs.rmSync(distAgentation, { force: true });
    }
  }

  for (const file of filesToCopy) {
    copyFileSafe(path.join(__dirname, file), path.join(distDir, file), `dist/${file}`);
  }

  // 4. Mirror content-hashed external assets/ (CSS, JS, lazy module datasets) into dist/assets/
  const rootAssetsDir = path.join(__dirname, 'assets');
  const distAssetsDir = path.join(distDir, 'assets');
  if (fs.existsSync(rootAssetsDir)) {
    copyDirClean(rootAssetsDir, distAssetsDir);
    console.log('[build] Synced assets/ -> dist/assets/');
  }

  console.log(`[build] ${isDev ? 'Development' : 'Production'} bundle ready in dist/ directory.`);
}

if (require.main === module) {
  buildDist();
}

module.exports = { buildDist, compactJsSafely, minifyCssSafely };
