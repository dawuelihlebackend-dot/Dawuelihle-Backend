const CACHE_NAME = 'crm-v4';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './logo.jpg',
  './favicon.ico',
  './favicon-96x96.png',
  './apple-touch-icon.png',
  './manifest.json',
  './live_app.js',
  './js/config.js',
  './js/utils.js',
  './js/api.js',
  './js/auth.js',
  './js/views/preview.js',
  './js/views/dashboard.js',
  './js/views/clients.js',
  './js/views/workflow.js',
  './js/views/payslips.js',
  './js/views/team.js',
  './js/views/settings.js',
  './js/views/expenses.js',
  './js/views/inventory.js',
  './js/views/field_reports.js',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  // Only cache GET requests for same-origin assets
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  // Pass through Firebase, Google Fonts, CDN requests — don't cache
  if (!url.origin.includes(self.location.origin)) return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      const fresh = fetch(event.request).then(response => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => cached);
      return cached || fresh;
    })
  );
});
