// Versi dan senarai fail diisi oleh vite.config.ts semasa binaan.
const VERSION = "fc05b68cfd5e";
const FILES = ["./","./apple-touch-icon.png","./favicon.ico","./icon-192.png","./icon-512.png","./icon-maskable-192.png","./icon-maskable-512.png","./index-De4XXDoV.js","./index-iXBahdeQ.css","./instrument-sans-latin-ext-wght-normal-8NMZjYNS.woff2","./instrument-sans-latin-wght-normal-C3if3YWj.woff2","./lexend-extra-wght-normal-DrNgVLVx.woff2","./lexend-latin-ext-wght-normal-DdlwwmGo.woff2","./lexend-latin-wght-normal-B35vnwOg.woff2","./lexend-vietnamese-wght-normal-ctFJcs6U.woff2","./logo-hareez360-besar-BKUH6jbV.webp","./logo-hareez360-kecil-CdjRkeHG.webp","./manifest.json"];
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
