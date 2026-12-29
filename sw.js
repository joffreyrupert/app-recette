// Mode hors ligne. Avec du réseau, l'app charge toujours la dernière version (et la garde en copie) ;
// sans réseau, ou si le réseau met plus de 3 s à répondre, elle utilise la copie.
const CACHE = 'recettes-v3';
const FILES = ['./', 'index.html', 'recettes.js', 'placard.js', 'courses.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const same = new URL(req.url).origin === location.origin;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = () => c.match(req, {ignoreSearch: true});
    const net = fetch(req, same ? {cache: 'no-cache'} : undefined).then(r => {
      if (r.ok || r.type === 'opaque') c.put(req, r.clone());
      return r;
    });
    if (!same) return (await hit()) || net; // polices : la copie suffit
    const wait = new Promise((_, no) => setTimeout(no, 3000));
    try { return await Promise.race([net, wait]); }
    catch { return (await hit()) || net; }
  }));
});
