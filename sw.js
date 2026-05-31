const CACHE_NAME = 'finanzas-personales-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './styles/main.css',
  './styles/dashboard.css',
  './styles/form.css',
  './styles/charts.css',
  './js/db.js',
  './js/utils.js',
  './js/charts.js',
  './js/ui.js',
  './js/app.js'
];

// Install Service Worker
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS).catch((err) => {
        console.warn('Failed to cache some assets:', err);
      });
    })
  );
  self.skipWaiting();
});

// Activate Service Worker
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch Event - Network First, fallback to Cache
self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Skip non-GET requests
  if (request.method !== 'GET') {
    return;
  }

  // Skip external resources (CDN, APIs)
  if (request.url.includes('cdn.jsdelivr.net') || request.url.includes('api.')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          // Cache the response for offline use
          if (response && response.status === 200) {
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, responseClone);
            });
          }
          return response;
        })
        .catch(() => {
          return caches.match(request);
        })
    );
    return;
  }

  // Cache first, fallback to network
  event.respondWith(
    caches.match(request).then((response) => {
      if (response) {
        return response;
      }
      return fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, responseClone);
            });
          }
          return response;
        })
        .catch(() => {
          return new Response('Offline - Resource not available', { status: 503 });
        });
    })
  );
});

// Background Sync (for future feature: sync data with server)
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-data') {
    event.waitUntil(
      // Future implementation for syncing with backend
      Promise.resolve()
    );
  }
});
