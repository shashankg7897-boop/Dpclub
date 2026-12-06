/* DP Club Manager service worker: makes the app open with no internet. Bump CACHE when you upload a new version. */
const CACHE='dp-club-v1';
const CORE=['./','index.html','manifest.webmanifest','mark.png','logo.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  if(r.mode==='navigate'){ // network first so a new upload shows up, cache when offline
    e.respondWith(fetch(r).then(x=>{const k=x.clone();caches.open(CACHE).then(c=>c.put('index.html',k));return x}).catch(()=>caches.match('index.html').then(x=>x||caches.match('./'))));return}
  e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(x=>{if(x&&(x.ok||x.type==='opaque'))caches.open(CACHE).then(c=>c.put(r,x.clone()));return x}).catch(()=>hit);return hit||net}));
});
