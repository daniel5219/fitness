// Service Worker: hält die App offline verfügbar.
// Die App-Seite wird immer zuerst frisch aus dem Internet geladen (Updates kommen sofort an),
// nur ohne Internet aus dem Speicher.
const CACHE = 'fitness-v6';
const CORE = ['./', './index.html', './manifest.json', './firebase-config.js', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
const EXTERN = ['www.gstatic.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const own = url.origin === location.origin;
  if (!own && !EXTERN.includes(url.hostname)) return;

  // Eigene Dateien: zuerst Internet (ohne Browser-Zwischenspeicher), sonst Speicher
  if (own) {
    e.respondWith(
      fetch(req, { cache: 'no-store' }).then(res => {
        if (res.ok) caches.open(CACHE).then(c => c.put(req, res.clone()));
        return res;
      }).catch(() => caches.match(req).then(hit => hit || caches.match('./index.html')))
    );
    return;
  }

  // Schriften und Firebase-Bibliotheken: zuerst Speicher, im Hintergrund aktualisieren
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(req);
    const net = fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') cache.put(req, res.clone());
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
