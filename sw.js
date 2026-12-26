// Versi dan senarai fail diisi oleh vite.config.ts semasa binaan.
const VERSION = "fc05b68cfd5e";
const FILES = ["./","./assets/icons/apple-touch-icon.png","./assets/icons/favicon.ico","./assets/icons/icon-192.png","./assets/icons/icon-512.png","./assets/icons/icon-maskable-192.png","./assets/icons/icon-maskable-512.png","./assets/index-De4XXDoV.js","./assets/index-iXBahdeQ.css","./assets/instrument-sans-latin-ext-wght-normal-8NMZjYNS.woff2","./assets/instrument-sans-latin-wght-normal-C3if3YWj.woff2","./assets/lexend-extra-wght-normal-DrNgVLVx.woff2","./assets/lexend-latin-ext-wght-normal-DdlwwmGo.woff2","./assets/lexend-latin-wght-normal-B35vnwOg.woff2","./assets/lexend-vietnamese-wght-normal-ctFJcs6U.woff2","./assets/logo-hareez360-besar-BKUH6jbV.webp","./assets/logo-hareez360-kecil-CdjRkeHG.webp","./manifest.json"];
const CACHE = `hareez360-${VERSION}`;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('hareez360-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    // Rangkaian dahulu supaya versi baharu diterima; cache apabila luar talian.
    event.respondWith(fetch(request).catch(async () => (await caches.match('./')) || Response.error()));
    return;
  }
  event.respondWith(caches.match(request).then((hit) => hit || fetch(request)));
});
