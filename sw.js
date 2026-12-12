// Guarda la app en el móvil para abrirla sin conexión. Los datos no pasan por aquí: viven en IndexedDB.
const CACHE = 'orbita-859c3b69f0';
const FILES = ["./","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png","voz/antes-del-amanecer.mp3","voz/el-camino-largo.mp3","voz/el-primer-minuto.mp3","voz/el-ruido.mp3","voz/hambre.mp3","voz/la-caida.mp3","voz/la-forja.mp3","voz/lo-que-quede.mp3","voz/mar-adentro.mp3","voz/ventanas-encendidas.mp3","assets/index-I8a0r2fo.js","assets/node.browser-B9ct-TQM.js","assets/node.browser-DrL_fS-c.js","assets/sdk-COn8Es-q.js","assets/funnel-display-latin-ext-wght-normal-DxkvHKaa.woff2","assets/funnel-display-latin-wght-normal-h7i3A3FI.woff2","assets/funnel-sans-latin-ext-wght-normal-CStSwzyf.woff2","assets/funnel-sans-latin-wght-normal-zzU05adE.woff2","assets/index-DipN8HDM.css","assets/newsreader-latin-ext-wght-italic-DFS986qL.woff2","assets/newsreader-latin-ext-wght-normal-C-3rgBeH.woff2","assets/newsreader-latin-wght-italic-Bxi8ein9.woff2","assets/newsreader-latin-wght-normal-CCVVNp6i.woff2"];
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
