// 一式を端末に保存し、電波がなくても開けるようにする。中身を更新すると VERSION が変わり、次に開いたときに入れ替わる
const VERSION='eikaiwa-b946f88cd354',FILES=['./','items.json','examples.json','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('eikaiwa-')&&x!==VERSION&&x!=='eikaiwa-fonts').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.host)){e.respondWith(caches.open('eikaiwa-fonts').then(async c=>await c.match(e.request)||fetch(e.request).then(r=>{c.put(e.request,r.clone());return r})));return}
  if(u.origin!==location.origin)return;
  e.respondWith(caches.open(VERSION).then(async c=>await c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})||fetch(e.request)))
});
