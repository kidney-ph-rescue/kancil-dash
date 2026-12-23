const V = 'kancil-dash-4';
const FILES = ['./', 'index.html', 'main.js', 'world.js', 'kit.js', 'models.js', 'props.js', 'course.js', 'net.js', 'audio.js', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'three.min.js', 'bagel.woff2', 'thumbs.webp'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => {
  const old = (await caches.keys()).filter(n => n.startsWith('kancil-dash') && n !== V); await Promise.all(old.map(n => caches.delete(n))); await self.clients.claim();
  if (old.length) for (const c of await self.clients.matchAll({ type: 'window' })) if (c.url.startsWith(self.registration.scope)) c.navigate(c.url).catch(() => {}); // show the update straight away
})()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).catch(() => e.request.mode === 'navigate' ? caches.match('index.html') : Response.error())));
});
