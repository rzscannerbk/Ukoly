/* Service worker – offline běh. Při každé změně souborů zvyš VERZE. */
const VERZE = 'ukoly-v2.1.0';
const SOUBORY = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.webmanifest',
  './obce.json',
  './lib/jsQR.js',
  './lib/qrcode.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERZE).then(c => c.addAll(SOUBORY)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERZE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Síť napřed, při výpadku z cache – nové verze se projeví hned po načtení.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })   // vždy ověřit na serveru – obejde 10min mezipaměť GitHub Pages
      .then(res => {
        const kopie = res.clone();
        caches.open(VERZE).then(c => c.put(e.request, kopie));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
