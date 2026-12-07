/* LEE BAR feedback — service worker: makes the pages installable and opens them offline.
   Network first, so a new version always wins when online; the cache is only a fallback. */
const CACHE = 'leebar-feedback-v2';
const SHELL = ['indexF.html', 'dashboard.html', 'install.html', 'config.js', 'manifest.json', 'manifest-dashboard.json',
  'assets/style.css', 'assets/common.js', 'assets/store.js', 'assets/kiosk.js', 'assets/dashboard.js', 'assets/msal-browser.min.js',
  'assets/leebar.png', 'assets/leebar-dark.png', 'assets/leebar-stacked.png', 'assets/noamer.png', 'assets/icon-192.png', 'assets/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // Microsoft sign-in and SharePoint always go to the network
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {}); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
