// Сначала сеть, чтобы обновления приходили сразу; кеш для игры без интернета. Чужие кеши не трогаем.
const C='kontur-igra-v2',F=['./','manifest.webmanifest',...['logo',...['title','flash','game-top','game-bot','skin','coil','coil-sh','hand','hand-sh','pin','card','cap','btn','btn-on','toggle-down','ink1','ink2','ink3','ink4','ink5','ink6'].map(n=>'kit/'+n)].map(n=>`assets/${n}.webp`),'assets/icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('kontur-igra-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(k=>k.put(e.request,c)))}return r}).catch(()=>caches.open(C).then(k=>k.match(e.request,{ignoreSearch:true}))))});
