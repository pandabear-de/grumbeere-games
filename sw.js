// Erzeugt von scripts/sw-erzeugen.mjs – nicht von Hand ändern.
const CACHE = 'grumbeere-0143e2bf50ae';
const DATEIEN = ["./","./apple-touch-icon.png","./assets/benchmark-DdTr9oll.js","./assets/erzeuger-arbeiter-CaQSjY2a.js","./assets/geber-arbeiter-UTPHXUxE.js","./assets/generator-BKTU4Bf9.js","./assets/index-C6Xv5-QK.css","./assets/index-wMW4Nn0O.js","./assets/ki-arbeiter-BkCVMQYK.js","./assets/ki-arbeiter-CGa0fsFB.js","./icon-192.png","./icon-512.png","./icon.svg","./index.html","./manifest.webmanifest"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((namen) => Promise.all(namen.filter((n) => n.startsWith('grumbeere-') && n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    // Seite: erst Netz (frische Version), sonst aus dem Cache.
    e.respondWith(fetch(req).catch(() => caches.match('./index.html', { cacheName: CACHE }).then((r) => r || caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((r) => r || fetch(req)));
});
