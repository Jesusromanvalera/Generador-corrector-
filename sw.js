/* Service worker del generador de correctores: guarda la aplicación y, tras el primer uso con conexión, las bibliotecas externas (PDF, Word, OCR). */
var PFX = 'app|' + self.registration.scope + '|', APP = PFX + '75fc84c5', LIBS = 'libs-v1';
var PRE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
var HOSTS = ['cdn.jsdelivr.net', 'cdnjs.cloudflare.com', 'unpkg.com', 'tessdata.projectnaptha.com'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(APP).then(function (c) { return c.addAll(PRE.map(function (u) { return new Request(u, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf(PFX) === 0 && k !== APP; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request; if (r.method !== 'GET') return;
  var u = new URL(r.url), propio = u.origin === self.location.origin;
  if (!propio && HOSTS.indexOf(u.hostname) < 0) return;
  e.respondWith((propio ? caches.open(APP) : caches.open(LIBS)).then(function (cache) {
    return cache.match(r, { ignoreSearch: propio }).then(function (hit) {
      if (hit) return hit;
      return fetch(r).then(function (res) {
        if (res && (res.ok || res.type === 'opaque')) { var cp = res.clone(); cache.put(r, cp); }
        return res;
      }).catch(function () { return propio && r.mode === 'navigate' ? caches.open(APP).then(function (c) { return c.match('index.html'); }).then(function (x) { return x || Response.error(); }) : Response.error(); });
    });
  }));
});
