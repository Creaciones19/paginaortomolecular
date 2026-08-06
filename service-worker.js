const CACHE = 'ortomolecular-v50';

const ASSETS = [
  './',
  './index.html',
  './styles.css?v=50',
  './script.js?v=50',
  './manifest.json?v=50',
  './icon-32.png?v=50',
  './icon-180.png?v=50',
  './icon-192.png?v=50',
  './icon-512.png?v=50',
  './logo-ortomolecular.png?v=50',
  './acido-folico-100-tab.jpg?v=50'
];

self.addEventListener('install', event => {
  self.skipWaiting();

  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE)
          .map(key => caches.delete(key))
      )
    )
  );

  self.clients.claim();
});

self.addEventListener('fetch', event => {
  event.respondWith(
    fetch(event.request)
      .then(response => {
        const copy = response.clone();

        caches.open(CACHE).then(cache => {
          cache.put(event.request, copy);
        });

        return response;
      })
      .catch(() => caches.match(event.request))
  );
});