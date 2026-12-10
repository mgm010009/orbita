// Guarda la app en el móvil para abrirla sin conexión. Los datos no pasan por aquí: viven en IndexedDB.
const CACHE = 'orbita-__V__';
const FILES = '__FILES__';
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
// En github.io comparten dominio varias apps: solo se borran las cachés de Órbita.
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('orbita-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    // Con conexión, siempre la última versión; sin ella (o si tarda), la guardada.
    e.respondWith((async () => {
      const guardada = await (await caches.open(CACHE)).match('./');
      const red = fetch(e.request);
      try { return await (guardada ? Promise.race([red, new Promise((_, no) => setTimeout(no, 3000))]) : red); } catch { return guardada || red; }
    })());
    return;
  }
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
