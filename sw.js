const CACHE='shadow-hunter-2027-v31';
const ASSETS=['./','./index.html','./style.css','./app.js','./manifest.json','./shadow-army-monarch-10s.mp4','./arise.svg','./assets/crests/rank-crests-v31.webp'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;e.respondWith((async()=>{try{const r=await fetch(e.request,{cache:'no-store'});if(r.ok){const c=await caches.open(CACHE);c.put(e.request,r.clone())}return r}catch(err){const c=await caches.open(CACHE);return(await c.match(e.request))||c.match('./index.html')}})())});
