// İnternetsiz açılış: oyun saklanan kopyadan hemen açılır, yenisi varsa arkada iner ve bir sonraki açılışta gelir. İlerleme burada değil, localStorage'da.
const AD = 'plaj', HEP = ['./', 'oyun.bin', 'kur.html', 'uyg.webmanifest', 'simge-180.png', 'simge-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(AD).then(c => c.addAll(HEP))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const k = u.origin + u.pathname.replace(/index\.html$/, '');
  e.respondWith(caches.open(AD).then(async c => {
    const eski = await c.match(k), yeni = fetch(k, { cache: 'no-cache' }).then(async r => { if (r.ok) await c.put(k, r.clone()); return r; });
    if (!eski) return yeni; e.waitUntil(yeni.catch(() => { })); return eski;
  }));
});
