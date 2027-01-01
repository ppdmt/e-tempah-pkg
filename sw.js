/* Service worker e-Tempah PKG: menyimpan rangka aplikasi supaya boleh dibuka dengan pantas
   dan memaparkan mesej luar talian. Data tempahan sentiasa diambil terus daripada sistem. */
const VERSI = 'etempah-v4';
const ASET = ['./', './index.html', './app.html', './tetapan.js', './manifest.webmanifest',
  './ikon/ikon-192.png', './ikon/ikon-512.png', './ikon/ikon-maskable-192.png', './ikon/ikon-maskable-512.png',
  './ikon/apple-touch-icon.png', './ikon/favicon-32.png', './ikon/favicon-48.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(ASET)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSI).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  const ikon = /\/ikon\//.test(new URL(req.url).pathname);
  if (ikon) {
    // Ikon: cache dahulu
    e.respondWith(caches.match(req).then(r => r || fetch(req)));
    return;
  }
  // Halaman dan tetapan: rangkaian dahulu supaya perubahan pautan segera berkesan; cache jika luar talian
  e.respondWith(fetch(req, { cache: 'no-cache' }).then(r => {
    if (r.ok) { const salin = r.clone(); caches.open(VERSI).then(c => c.put(req, salin)); }
    return r;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
});
