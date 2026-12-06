const CACHE_NAME="jarvis-2-4-v6";
const FILES=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE_NAME).map(n=>caches.delete(n)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
  const req=e.request;if(req.method!=="GET")return;
  const u=new URL(req.url);if(u.origin!==self.location.origin)return;
  const isPage=req.mode==="navigate"||u.pathname.endsWith("/index.html")||u.pathname.endsWith("/");
  if(isPage){
    // Red primero: las actualizaciones llegan; sin Internet usa la copia guardada
    e.respondWith(fetch(req).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE_NAME).then(x=>x.put("./index.html",c))}return r}).catch(()=>caches.match("./index.html")));
    return;
  }
  e.respondWith(caches.match(req).then(c=>c||fetch(req).then(r=>{if(r.ok){const c2=r.clone();caches.open(CACHE_NAME).then(x=>x.put(req,c2))}return r})));
});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window"}).then(l=>l[0]?l[0].focus():clients.openWindow("./")))});
