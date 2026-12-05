const CACHE_NAME = 'wolfies-2nd-woof-v17';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './curriculum.json',
  './icon-96.png',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './toolbar-wolfie.png',
  './wolfie-assistant.png',
  './mood-happy.png',
  './mood-frisky.png',
  './mood-gentle.png',
  './mood-curious.png',
  './mood-sleepy.png',
  './mood-focused.png',
  './mood-pondering.png',
  './mood-perky.png',
  './mood-cautious.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      // Cache files one by one so a single missing file can never block the service worker from installing.
      .then((cache) => Promise.all(ASSETS.map((url) => cache.add(url).catch(() => null))))
      .then(() => self.skipWaiting())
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
  const isPage = event.request.mode === 'navigate' || event.request.destination === 'document';
  if (isPage) {
    // Network-first for the app page so updates pushed to GitHub show up right away;
    // falls back to the cached copy when offline.
    event.respondWith(
      fetch(event.request).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match(event.request).then((c) => c || caches.match('./index.html')))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        }
        return res;
      });
    })
  );
});
