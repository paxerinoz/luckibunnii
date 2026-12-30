'use strict';
const ROOT=self.registration.scope;
const PREFIX='cesnjica-'+new URL(ROOT).pathname+'-';
const CACHE=PREFIX+'v1.2.0';
const FILES=['./','./index.html','./style.css','./data.js','./fitness.js','./poses.js','./common.js','./views.js','./app.js','./sync.js','./firebase-config.js','./manifest.webmanifest','./assets/fitness.svg','./assets/cherries.svg','./assets/icon-180.png','./assets/icon-192.png','./assets/icon-512.png','./assets/icon-mask.png','./assets/jedi-1.webp','./assets/jedi-2.webp','./assets/jedi-3.webp','./assets/fonts/DMSans_400Regular.woff','./assets/fonts/DMSans_700Bold.woff','./assets/fonts/Fraunces_700Bold.woff'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const store=await caches.open(CACHE);
 await store.addAll(FILES.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET')return;
 const exercise=req.destination==='image'&&(req.url.startsWith('https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/')||req.url.startsWith('https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/'));
 const sdk=req.url.startsWith('https://www.gstatic.com/firebasejs/13.5.1/firebase-')&&req.destination==='script';
 if(!exercise&&!sdk&&!FILES.includes(u.origin+u.pathname))return;
 event.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   const hit=await cache.match(req,{ignoreSearch:!exercise&&!sdk});
   if(hit)return hit;
   const res=await fetch(req);
   if(res.ok||exercise&&res.type==='opaque')await cache.put(req,res.clone()).catch(()=>{});
   return res;
 })());
});
