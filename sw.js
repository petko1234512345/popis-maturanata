// Omogućuje rad bez interneta nakon prvog otvaranja.
const CACHE = 'popis-v1';
const DATOTEKE = ['./', './index.html', './ucenici.json', './manifest.json', './ikona-192.png', './ikona-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(DATOTEKE))));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x))))));
// Najprije s mreže (da se vide novi podaci), a bez mreže iz spremljene kopije.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    const kopija = r.clone(); caches.open(CACHE).then(c => c.put(e.request, kopija)); return r;
  }).catch(() => caches.match(e.request)));
});
