const CACHE_NAME = 'wolfies-2nd-woof-v10';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './data/curriculum.json',
  './icons/icon-96.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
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
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        }
        return res;
      }).catch(() => cached);
    })
  );
});
