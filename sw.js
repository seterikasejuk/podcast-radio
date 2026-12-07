const CACHE_NAME = 'clock-wheel-studio-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Pass-through fetch handler required for Chrome PWA installability
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
