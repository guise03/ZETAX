const CACHE = 'zetax-traductor-v3'; // súbele el número (v4, v5...) cada vez que cambies archivos
const FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./img/apple-touch-icon.png",
  "./img/icon-192.png",
  "./img/icon-512.png",
  "./img/icon-maskable-512.png",
  "./img/logo.png",
  "./img/zeta-celebra.png",
  "./img/zeta-feliz.png",
  "./img/zeta-gafas.png",
  "./img/zeta-guino.png",
  "./img/zeta-laptop.png",
  "./img/zeta-piensa.png",
  "./img/zeta-pizarra.png"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && (k.startsWith('zetax-traductor-') || k === 'traductor-algebraico-v2')).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
