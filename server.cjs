const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const { pathToFileURL } = require('url');

// Charge optionnellement un fichier .env local s'il est présent (zéro dépendance externe)
function loadOptionalLocalEnv() {
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) return;
  try {
    const raw = fs.readFileSync(envPath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx === -1) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (key && process.env[key] === undefined) {
        process.env[key] = val;
      }
    }
  } catch (err) {
    console.warn('[Serveur Local] Lecture .env ignorée:', err.message);
  }
}

loadOptionalLocalEnv();

const PROD_AI_PROXY_URL = process.env.PEDIA_AI_PROXY_URL || 'https://qcm-p-diatrie-coral.vercel.app/api/ai';

function hasLocalGeminiEnvKeys() {
  if (process.env.GEMINI_API_KEYS || process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
    return true;
  }
  for (let i = 1; i <= 5; i++) {
    if (process.env[`GEMINI_API_KEY_${i}`]) return true;
  }
  return false;
}

let cachedLocalAiHandlerPromise = null;
function getLocalAiHandler() {
  if (!cachedLocalAiHandlerPromise) {
    const aiModuleUrl = pathToFileURL(path.join(__dirname, 'api', 'ai.js')).href;
    cachedLocalAiHandlerPromise = import(aiModuleUrl).then((m) => m.default);
  }
  return cachedLocalAiHandlerPromise;
}

const MAX_REQUEST_BODY_BYTES = 2 * 1024 * 1024; // 2 Mo

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > MAX_REQUEST_BODY_BYTES) {
        const err = new Error('PAYLOAD_TOO_LARGE');
        err.status = 413;
        req.destroy();
        return reject(err);
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

async function handleAiEndpoint(req, res) {
  const origin = req.headers.origin || '*';
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, X-Pedia-Client, Authorization',
      'Cache-Control': 'no-store'
    });
    return res.end();
  }

  try {
    const rawBody = req.method === 'POST' ? await readRequestBody(req) : undefined;
    const authHeader = req.headers.authorization || '';

    if (hasLocalGeminiEnvKeys()) {
      const handler = await getLocalAiHandler();
      const localHeaders = {
        'Content-Type': req.headers['content-type'] || 'application/json',
        'Origin': req.headers.origin || `http://localhost:${port}`
      };
      if (authHeader) localHeaders.Authorization = authHeader;
      const webReq = new Request(`http://localhost:${port}/api/ai`, {
        method: req.method,
        headers: localHeaders,
        body: rawBody && rawBody.length > 0 ? rawBody : undefined
      });
      const webRes = await handler(webReq);
      const text = await webRes.text();
      res.writeHead(webRes.status, {
        'Content-Type': webRes.headers.get('content-type') || 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': origin,
        'Cache-Control': 'no-store'
      });
      return res.end(text);
    }

    // Relais transparent vers le proxy IA de production Vercel (zéro .env requis en dev local)
    const upstreamUrl = new URL(PROD_AI_PROXY_URL);
    const upstreamHeaders = {
      'Content-Type': req.headers['content-type'] || 'application/json',
      'X-Pedia-Client': 'local-dev-relay',
      ...(rawBody ? { 'Content-Length': rawBody.length } : {})
    };
    if (authHeader) upstreamHeaders.Authorization = authHeader;
    const upstreamReq = https.request(
      {
        hostname: upstreamUrl.hostname,
        port: upstreamUrl.port || 443,
        path: upstreamUrl.pathname + upstreamUrl.search,
        method: req.method,
        headers: upstreamHeaders
      },
      (upstreamRes) => {
        res.writeHead(upstreamRes.statusCode || 502, {
          'Content-Type': upstreamRes.headers['content-type'] || 'application/json; charset=utf-8',
          'Access-Control-Allow-Origin': origin,
          'Cache-Control': 'no-store'
        });
        upstreamRes.pipe(res);
      }
    );

    upstreamReq.on('error', (err) => {
      res.writeHead(502, {
        'Content-Type': 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': origin,
        'Cache-Control': 'no-store'
      });
      res.end(JSON.stringify({
        error: 'AI_UNAVAILABLE',
        message: `Relais local vers /api/ai impossible : ${err.message}`,
        retryable: true
      }));
    });

    if (rawBody && rawBody.length > 0) {
      upstreamReq.write(rawBody);
    }
    upstreamReq.end();
  } catch (err) {
    res.writeHead(500, {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': origin,
      'Cache-Control': 'no-store'
    });
    res.end(JSON.stringify({
      error: 'AI_UNAVAILABLE',
      message: err.message || 'Erreur serveur IA local',
      retryable: true
    }));
  }
}

// Port de départ
let port = parseInt(process.env.PORT, 10) || 3000;
const publicDir = path.resolve(
  fs.existsSync(path.join(__dirname, 'dist')) ? path.join(__dirname, 'dist') : __dirname
);
const publicDirWithSep = publicDir.endsWith(path.sep) ? publicDir : publicDir + path.sep;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf'
};

function createServer() {
  const server = http.createServer((req, res) => {
    const rawPath = (req.url || '/').split('?')[0];
    if (rawPath === '/api/ai') {
      handleAiEndpoint(req, res);
      return;
    }
    let cleanUrl;
    try {
      cleanUrl = decodeURIComponent(rawPath);
    } catch {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('400 Requête invalide');
    }

    if (cleanUrl === '/' || cleanUrl === '') {
      cleanUrl = '/index.html';
    }

    // Résolution sécurisée empêchant toute traversée ou accès à un dossier frère
    const relativePath = cleanUrl.replace(/^[/\\]+/, '');
    let filePath = path.resolve(publicDir, relativePath);

    if (filePath !== publicDir && !filePath.startsWith(publicDirWithSep)) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('403 Interdit');
    }

    fs.stat(filePath, (err, stats) => {
      // Si le fichier n'existe pas ou est un dossier, renvoyer index.html (SPA Fallback)
      if (err || stats.isDirectory()) {
        filePath = path.join(publicDir, 'index.html');
      }

      fs.readFile(filePath, (readErr, content) => {
        if (readErr) {
          res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
          return res.end('404 Introuvable');
        }

        const ext = path.extname(filePath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';

        res.writeHead(200, {
          'Content-Type': contentType,
          'Cache-Control': 'no-cache',
          'Access-Control-Allow-Origin': '*'
        });
        res.end(content);
      });
    });
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      port++;
      createServer();
    } else {
      console.error('[Serveur Local] Erreur :', err);
    }
  });

  server.listen(port, () => {
    const url = `http://localhost:${port}`;
    console.log('============================================================');
    console.log('  🚀 PédiaDrill — Serveur Local Actif');
    console.log('============================================================');
    console.log(`  🌐 URL de l'application : ${url}`);
    console.log(`  📂 Dossier servi        : ${publicDir}`);
    console.log('  💡 Appuyez sur Ctrl+C pour arrêter le serveur.');
    console.log('============================================================');

    // Ouvrir automatiquement le navigateur sur Windows
    const openCmd = process.platform === 'win32' ? `start ${url}` : `open ${url}`;
    exec(openCmd, (execErr) => {
      if (execErr) {
        console.log(`  👉 Veuillez ouvrir votre navigateur sur : ${url}`);
      }
    });
  });
}

createServer();
