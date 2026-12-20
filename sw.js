/* ClubDesk service worker: opens the app with no internet, shows notifications, opens the app when a notification is tapped.
   Bump CACHE when you upload a new version. */
const CACHE='clubdesk-v2';
const CORE=['./','index.html','manifest.webmanifest','mark.png','logo.png','icon-192.png','icon-512.png','badge-96.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  /* only the app's own files, Firebase SDK scripts and fonts are cached; Firebase data calls always go to the network */
  if(u.origin!==location.origin&&!/(^|\.)gstatic\.com$|^fonts\.googleapis\.com$/.test(u.hostname))return;
  if(r.mode==='navigate'){ // network first so a new upload shows up; cached copy when offline
    e.respondWith(fetch(r).then(x=>{if(x&&x.ok){const k=x.clone();caches.open(CACHE).then(c=>c.put('index.html',k))}return x}).catch(()=>caches.match('index.html').then(x=>x||caches.match('./'))));return}
  e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(x=>{if(x&&(x.ok||x.type==='opaque'))caches.open(CACHE).then(c=>c.put(r,x.clone()));return x}).catch(()=>hit);return hit||net}));
});
/* tap on a notification: focus the open app and go to the right page, or open the app if it is closed */
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const hash=(e.notification.data&&e.notification.data.hash)||'#floor';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
    for(const c of list){
      if('focus' in c){
        return c.focus().then(w=>{try{w&&w.postMessage({type:'goto',hash})}catch(_){}return w});
      }
    }
    return self.clients.openWindow('./'+hash);
  }));
});
/* Groundwork for true background push (needs Firebase Cloud Messaging + a server; not switched on yet).
   If a push ever arrives with a JSON payload {title, body, tag, hash} it is shown here. */
self.addEventListener('push',e=>{
  let d={};try{d=e.data?e.data.json():{}}catch(_){}
  if(!d.title)return;
  e.waitUntil(self.registration.showNotification(d.title,{body:d.body||'',tag:d.tag,icon:'icon-192.png',badge:'badge-96.png',data:{hash:d.hash||'#floor'}}));
});
