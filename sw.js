// Service worker : met l'appli en cache pour qu'elle marche hors connexion.
// Change VERSION à chaque mise à jour des fichiers pour forcer le rafraîchissement.
const VERSION = 'grimoire-v1';
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './fonts/fonts.css',
  './fonts/cinzel-decorative-latin-700-normal.woff2',
  './fonts/alegreya-latin-400-normal.woff2',
  './fonts/alegreya-latin-500-normal.woff2',
  './fonts/alegreya-latin-700-normal.woff2',
  './icons/icon-192.png', './icons/icon-512.png',
  './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Réseau d'abord pour la page (pour recevoir les mises à jour), cache d'abord pour le reste.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); return r; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
