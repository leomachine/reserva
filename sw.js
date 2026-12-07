// Mínimo para que Android permita instalar la app y compartir hacia ella.
// Red primero; si no hay cobertura, sirve la última copia de la página.
const CACHE = 'reserva-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone(); caches.open(CACHE).then(c => c.put(u.pathname, copy)); return r;
  }).catch(() => caches.match(u.pathname)));
});
