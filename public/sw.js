// Service Worker for CalGEM AR Training Tool (CARTT)
// v5: GitHub Pages subpath-safe relative caching, auto-purges older caches, network-first for live updates
const CACHE_NAME = 'cartt-cache-v5';
const ASSETS_TO_CACHE = [
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon.svg'
];

function isDevHost() {
  const host = (self.location && self.location.hostname) || '';
  return host === 'localhost' || host === '127.0.0.1' || host.startsWith('ais-dev-');
}

self.addEventListener('install', (event) => {
  self.skipWaiting();
  if (isDevHost()) return;
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE).catch((err) => {
        console.warn('Pre-cache error (non-fatal):', err);
      });
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      const purgedOldCache = keys.some((k) => k !== CACHE_NAME);

      await Promise.all(
        keys.map((key) => {
          if (isDevHost() || key !== CACHE_NAME) {
            return caches.delete(key);
          }
          return Promise.resolve(false);
        })
      );

      await self.clients.claim();

      if (isDevHost()) {
        await self.registration.unregister();
      }

      // Immediately force any open window stuck on stale cartt-cache-v1 bundles to load fresh code
      if (isDevHost() || purgedOldCache) {
        const windowClients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
        await Promise.all(
          windowClients.map((client) => {
            if ('navigate' in client) {
              return client.navigate(client.url).catch(() => {});
            }
            return Promise.resolve();
          })
        );
      }
    })()
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  // On dev hosts, never intercept anything — always go straight to network
  if (isDevHost()) return;

  const url = new URL(event.request.url);

  // Never intercept cross-origin requests (Firestore, Google Fonts, etc.), API calls, or Vite dev modules
  if (
    url.origin !== self.location.origin ||
    url.pathname.startsWith('/api') ||
    url.pathname.startsWith('/src/') ||
    url.pathname.startsWith('/@') ||
    url.pathname.startsWith('/node_modules/') ||
    url.pathname.startsWith('/__vite')
  ) {
    return;
  }

  // Network-first: always load fresh app code when online; fall back to cache only if offline
  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (
          networkResponse &&
          networkResponse.status === 200 &&
          networkResponse.type === 'basic' &&
          !url.pathname.endsWith('.tsx') &&
          !url.pathname.endsWith('.ts')
        ) {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        return caches.match(event.request).then((cachedResponse) => {
          if (cachedResponse) return cachedResponse;
          if (event.request.mode === 'navigate') {
            return caches.match('./');
          }
          return new Response('Offline', { status: 503 });
        });
      })
  );
});
