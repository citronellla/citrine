// Citrine service worker: lets the app open offline and install to the home screen.
const CACHE = 'citrine-v16';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/crystal-192.png', './icons/crystal-512.png',
  './icons/crystal-apple.png', './icons/crystal-favicon.png', './lib/pdf.min.mjs', './lib/pdf.worker.min.mjs',
  './fonts/inter.woff', './fonts/inter-italic.woff', './fonts/lora.woff', './fonts/lora-italic.woff', './fonts/pixelify.woff',
  './fonts/geist-pixel.woff',];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== 'GET' || u.origin !== location.origin) return;
  if (/^\/(ping|meta|transcript|inbox|media|img|clip|pinterest)\b/.test(u.pathname) || u.search) return; // PC helper calls: never cache
  if (req.mode === 'navigate' || u.pathname.endsWith('/') || u.pathname.endsWith('.html')) {
    // the app page: newest from the network, cached copy when offline
    e.respondWith(fetch(req).then(r => { if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put('./index.html', cp)); } return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(m => m || fetch(req).then(r => {
    if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); }
    return r;
  })));
});
