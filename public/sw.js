
const CACHE_NAME = 'walk-plus-v1';
const STATIC_CACHE = 'walk-plus-static-v1';
const ROUTES_CACHE = 'walk-plus-routes-v1';

const STATIC_ASSETS = [
  '/',
  '/manifest.json',
  '/placeholder.svg'
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
  console.log('Service Worker: Installing...');
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then(cache => {
        console.log('Service Worker: Caching static assets');
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate event - clean old caches
self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activating...');
  event.waitUntil(
    caches.keys()
      .then(cacheNames => {
        return Promise.all(
          cacheNames.map(cacheName => {
            if (cacheName !== STATIC_CACHE && cacheName !== ROUTES_CACHE) {
              console.log('Service Worker: Deleting old cache:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => self.clients.claim())
  );
});

// Fetch event - implement caching strategies
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Cache strategy for routes and safety data
  if (url.pathname.includes('/functions/') && 
      (url.pathname.includes('safety') || url.pathname.includes('routes'))) {
    event.respondWith(
      caches.open(ROUTES_CACHE)
        .then(cache => {
          return cache.match(request)
            .then(cachedResponse => {
              // Return cached version for offline, but fetch fresh data in background
              if (cachedResponse) {
                // Background fetch to update cache
                fetch(request)
                  .then(response => {
                    if (response.ok) {
                      cache.put(request, response.clone());
                    }
                  })
                  .catch(() => console.log('Background fetch failed'));
                
                return cachedResponse;
              }
              
              // No cache, fetch from network
              return fetch(request)
                .then(response => {
                  if (response.ok) {
                    cache.put(request, response.clone());
                  }
                  return response;
                })
                .catch(() => {
                  // Return offline fallback if available
                  return new Response(JSON.stringify({
                    error: 'Offline',
                    message: 'Datos almacenados en caché no disponibles'
                  }), {
                    headers: { 'Content-Type': 'application/json' }
                  });
                });
            });
        })
    );
    return;
  }

  // Default network-first strategy for other requests
  event.respondWith(
    fetch(request)
      .catch(() => {
        return caches.match(request)
          .then(cachedResponse => {
            return cachedResponse || new Response('Offline');
          });
      })
  );
});

// Listen for messages from main thread
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data && event.data.type === 'CLEAR_ROUTES_CACHE') {
    caches.delete(ROUTES_CACHE)
      .then(() => {
        event.ports[0].postMessage({ success: true });
      });
  }
});
