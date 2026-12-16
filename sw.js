/* Corredor de Arte: modo sin conexión. Prioriza la red (siempre la versión más nueva) y guarda copia para jugar sin internet. */
const CACHE='corredor-arte-v2';
const CORE=['./','index.html','phaser.min.js','manifest.webmanifest','icon-192.png','icon-512.png','menu.jpg','tienda.jpg','final.jpg','portraits.png','shop_atlas.png',
'girl_atlas.png','boy_atlas.png','c1_atlas.png','c2_atlas.png','c3_atlas.png','c4_atlas.png','girl_front.png','boy_front.png','bed_blanket.png','manta.png',
'bg01.jpg','bg02.jpg','bg03.jpg','bg04.jpg','bg05.jpg','bg06.jpg','bg07.jpg','bg08.jpg','bg09.jpg','bg10.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.location.origin))return;
e.respondWith(fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))))});
