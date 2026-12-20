// THE VOIDNESS service worker: offline play + auto-update.
// Bump BUILD on every release; the page shows it on the menu.
const BUILD = '2026.12.20-1';
const CACHE = 'voidness-' + BUILD;
const CORE = ['./', './index.html', './lib/three.module.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith('voidness-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('message', (e) => { if (e.data === 'build') e.source.postMessage({ build: BUILD }); });

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;            // CDN fallback etc. → straight to network

  // The bootstrap HEAD-checks ./lib/three.module.js; answer it from cache when offline.
  if (req.method === 'HEAD') {
    e.respondWith(fetch(req).catch(() => caches.match(req, { ignoreMethod: true, ignoreSearch: true })
      .then((r) => r ? new Response(null, { status: 200, headers: r.headers }) : Response.error())));
    return;
  }
  if (req.method !== 'GET') return;

  // Page: network-first so testers always get the newest build when online.
  if (req.mode === 'navigate' || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/')) {
    e.respondWith(fetch(req).then((r) => {
      if (r.ok) { const cp = r.clone(); caches.open(CACHE).then((c) => c.put('./index.html', cp)); }
      return r;
    }).catch(() => caches.match('./index.html')));
    return;
  }

  // Everything else: cache-first.
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((r) => {
    if (r.ok) { const cp = r.clone(); caches.open(CACHE).then((c) => c.put(req, cp)); }
    return r;
  })));
});
