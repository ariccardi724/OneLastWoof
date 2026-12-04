const CACHE_NAME = 'wolfies-2nd-woof-v8';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './data/curriculum.json',
  './icons/icon-192.png',
  './icons/apple-touch-icon.png',
  './icons/toolbar-wolfie.png',
  './assets/wolfie-assistant.png',
  './assets/mood-happy.png',
  './assets/mood-frisky.png',
  './assets/mood-gentle.png',
  './assets/mood-curious.png',
  './assets/mood-sleepy.png',
  './assets/mood-focused.png',
  './assets/mood-pondering.png',
  './assets/mood-perky.png',
  './assets/mood-cautious.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
