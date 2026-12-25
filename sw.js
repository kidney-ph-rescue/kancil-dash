const V = 'kancil-dash-33';
const FILES = ['./', 'index.html', 'main.js', 'world.js', 'kit.js', 'models.js', 'rides.js', 'ocean.js', 'maps.js', 'board.js', 'props.js', 'course.js', 'arcade.js', 'play.js', 'rally.js', 'badminton.js', 'volley.js', 'pins.js', 'bowling.js', 'circuit.js', 'race.js', 'wire.js', 'kart.js', 'party.js', 'climb.js', 'table.js', 'arena.js', 'shoot.js', 'pong.js', 'goal.js', 'cue.js', 'obby.js', 'parry.js', 'hantu.js', 'telur.js', 'lane.js', 'buah.js', 'terbang.js', 'lapis.js', 'hoop.js', 'ketuk.js', 'panah.js', 'pancing.js', 'golf.js', 'boom.js', 'naga.js', 'zombi.js', 'kad.js', 'duel.js', 'lukis.js', 'kuiz.js', 'g19.webp', 'g20.webp', 'g21.webp', 'g22.webp', 'g23.webp', 'g24.webp', 'g25.webp', 'g26.webp', 'g27.webp', 'g28.webp', 'g29.webp', 'g30.webp', 'g31.webp', 'g32.webp', 'g33.webp', 'g10.webp', 'g11.webp', 'g12.webp', 'g13.webp', 'g14.webp', 'g15.webp', 'g16.webp', 'g17.webp', 'g18.webp', 'backdrop.js', 'g5.webp', 'g6.webp', 'g7.webp', 'g8.webp', 'g9.webp', 'g0.webp', 'g1.webp', 'g2.webp', 'g3.webp', 'g4.webp', 'net.js', 'audio.js', 'voice.js', 'peerjs.min.js', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'three.min.js', 'bagel.woff2', 'thumbs.webp', 'rides.webp'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => {
  const old = (await caches.keys()).filter(n => n.startsWith('kancil-dash') && n !== V); await Promise.all(old.map(n => caches.delete(n))); await self.clients.claim();
  if (old.length) for (const c of await self.clients.matchAll({ type: 'window' })) if (c.url.startsWith(self.registration.scope)) c.navigate(c.url).catch(() => {}); // show the update straight away
})()));
// only ever read this game's own cache: other games on the same site keep caches too
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(caches.open(V).then(async c => await c.match(e.request, { ignoreSearch: true }) || fetch(e.request).catch(() => e.request.mode === 'navigate' ? c.match('index.html') : Response.error())));
});
