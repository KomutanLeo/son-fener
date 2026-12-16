/* Önce ağ, ağ yoksa son kopya: güncelleme hemen gelir, oyun internetsiz de açılır. */
const K='sonfener-5';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(K).then(c=>c.addAll(['./','manifest.webmanifest','simge/192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('sonfener-')&&k!==K).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;e.respondWith(fetch(r,{cache:'no-cache'}).then(a=>{if(a.ok){const b=a.clone();e.waitUntil(caches.open(K).then(c=>c.put(r,b)))}return a}).catch(()=>caches.match(r,{ignoreSearch:true}).then(a=>a||Response.error())))});
