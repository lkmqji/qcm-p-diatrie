// PédiaDrill Service Worker - Resilient Offline-First Cache & Fast Launch
const CACHE_NAME = 'pedia-drill-v1.9.4';
const EXTERNAL_CACHE_NAME = 'pedia-drill-external-v1';
const MAX_EXTERNAL_CACHE_ENTRIES = 200;

const ASSETS_TO_CACHE = [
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
  './assets/style.59e0ca84.css',
  './assets/app.56ac2283.js',
  './assets/boot.68789b7b.js',
  './assets/data/chapters.078a677c.js'
];

function isCacheableExternalRequest(url) {
  const host = url.hostname;
  const pathname = url.pathname;

  // Google Fonts stylesheets and font binaries
  if (host === 'fonts.googleapis.com' || host === 'fonts.gstatic.com') {
    return 'cache-first';
  }
  // Firebase compat JS SDKs hosted on gstatic
  if (host === 'www.gstatic.com' && pathname.startsWith('/firebasejs/')) {
    return 'swr';
  }
  // Medical exam media stored in Supabase public storage
  if (host.endsWith('.supabase.co') && pathname.includes('/storage/v1/object/public/')) {
    return 'cache-first';
  }
  return null;
}

async function trimCache(cacheName, maxEntries) {
  try {
    const cache = await caches.open(cacheName);
    const keys = await cache.keys();
    if (keys.length <= maxEntries) return;
    const excess = keys.length - maxEntries;
    await Promise.all(keys.slice(0, excess).map((req) => cache.delete(req)));
  } catch (err) {
    console.warn('[SW] Cache trim warning:', err);
  }
}

async function putInCache(cacheName, request, response, maxEntries = 0) {
  try {
    if (!response) return;
    // Allow standard 200 responses and valid opaque cross-origin image/font responses
    if (response.status !== 200 && response.type !== 'opaque') return;
    const cache = await caches.open(cacheName);
    await cache.put(request, response);
    if (maxEntries > 0) {
      await trimCache(cacheName, maxEntries);
    }
  } catch (err) {
    console.warn('[SW] Cache put warning:', err);
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        ASSETS_TO_CACHE.map((assetUrl) =>
          cache.add(assetUrl).catch((err) => {
            console.warn('[SW] Pre-cache skipped for', assetUrl, err);
          })
        )
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  const keepCaches = new Set([CACHE_NAME, EXTERNAL_CACHE_NAME]);
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => !keepCaches.has(key)).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  let url;
  try {
    url = new URL(event.request.url);
  } catch {
    return;
  }

  // Only handle http(s) requests
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // 1. Same-origin API endpoints (e.g. /api/ping): ALWAYS Network-Only, never cached
  if (url.origin === self.location.origin && url.pathname.startsWith('/api/')) {
    return;
  }

  // 2. Navigation / HTML Document requests: Network-First with cache fallback
  const acceptHeader = event.request.headers.get('accept') || '';
  const isHtml =
    event.request.mode === 'navigate' ||
    event.request.destination === 'document' ||
    acceptHeader.includes('text/html');

  if (isHtml && url.origin === self.location.origin) {
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            event.waitUntil(putInCache(CACHE_NAME, event.request, networkResponse.clone()));
          }
          return networkResponse;
        })
        .catch(() =>
          caches.match(event.request).then((cached) => cached || caches.match('./index.html'))
        )
    );
    return;
  }

  // 3. Content-hashed immutable bundles (/assets/): Cache-First for instant 0ms launch
  if (url.origin === self.location.origin && url.pathname.startsWith('/assets/')) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(event.request).then((cachedResponse) => {
          if (cachedResponse) return cachedResponse;
          return fetch(event.request)
            .then((networkResponse) => {
              if (networkResponse && networkResponse.status === 200) {
                event.waitUntil(putInCache(CACHE_NAME, event.request, networkResponse.clone()));
              }
              return networkResponse;
            })
            .catch(() => new Response('Offline', { status: 503, statusText: 'Service Unavailable' }));
        })
      )
    );
    return;
  }

  // 4. Other same-origin static assets: Stale-While-Revalidate for instant launch
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        const fetchPromise = fetch(event.request)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200) {
              event.waitUntil(putInCache(CACHE_NAME, event.request, networkResponse.clone()));
            }
            return networkResponse;
          })
          .catch(() => cachedResponse || new Response('Offline', { status: 503, statusText: 'Service Unavailable' }));

        event.waitUntil(fetchPromise);
        return cachedResponse || fetchPromise;
      })
    );
    return;
  }

  // 4. Allowlisted external static assets (Google Fonts, Firebase SDKs, Supabase medical images)
  // Dynamic APIs (Gemini, Firestore, Auth, Translate, GitHub API) bypass SW completely.
  const externalStrategy = isCacheableExternalRequest(url);
  if (!externalStrategy) {
    return;
  }

  if (externalStrategy === 'cache-first') {
    event.respondWith(
      caches.open(EXTERNAL_CACHE_NAME).then((cache) =>
        cache.match(event.request).then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse;
          }
          return fetch(event.request).then((networkResponse) => {
            if (networkResponse && (networkResponse.status === 200 || networkResponse.type === 'opaque')) {
              event.waitUntil(
                putInCache(EXTERNAL_CACHE_NAME, event.request, networkResponse.clone(), MAX_EXTERNAL_CACHE_ENTRIES)
              );
            }
            return networkResponse;
          });
        })
      )
    );
    return;
  }

  // Stale-While-Revalidate for external SDK scripts (Firebase compat)
  event.respondWith(
    caches.open(EXTERNAL_CACHE_NAME).then((cache) =>
      cache.match(event.request).then((cachedResponse) => {
        const fetchPromise = fetch(event.request)
          .then((networkResponse) => {
            if (networkResponse && (networkResponse.status === 200 || networkResponse.type === 'opaque')) {
              event.waitUntil(
                putInCache(EXTERNAL_CACHE_NAME, event.request, networkResponse.clone(), MAX_EXTERNAL_CACHE_ENTRIES)
              );
            }
            return networkResponse;
          })
          .catch(() => cachedResponse || new Response('Offline', { status: 503, statusText: 'Service Unavailable' }));

        event.waitUntil(fetchPromise);
        return cachedResponse || fetchPromise;
      })
    )
  );
});
