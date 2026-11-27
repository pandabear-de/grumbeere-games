// Erzeugt von scripts/sw-erzeugen.mjs – nicht von Hand ändern.
const CACHE = 'grumbeere-acc965c5cc47';
const DATEIEN = ["./","./apple-touch-icon.png","./assets/benchmark-DX21B573.js","./assets/erzeuger-arbeiter-5VJnnArg.js","./assets/geber-arbeiter-UTPHXUxE.js","./assets/index-D-wpny47.css","./assets/index-DyhQ-_k1.js","./assets/ki-arbeiter-BAgRIrYF.js","./assets/ki-arbeiter-CGa0fsFB.js","./assets/ki-arbeiter-CuiS_6AB.js","./icon-192.png","./icon-512.png","./icon.svg","./index.html","./manifest.webmanifest"];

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
