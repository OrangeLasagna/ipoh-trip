// Offline support. Pages load fresh when online (so plan and weather updates show), cached copy when offline.
const CACHE='ipoh-trip-v24';
const CORE=['./','index.html','data.js','manifest.webmanifest','img/civic-cut.webp','img/s70-cut.webp','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET')return;
  const url=new URL(req.url);
  const fresh=req.mode==='navigate'||/\.(html|js|webmanifest)$/.test(url.pathname);
  if(url.origin===location.origin&&fresh){
    // no-cache: always ask GitHub whether the page changed (a cheap check), never reuse a stale browser copy
    const net=req.mode==='navigate'?fetch(req.url,{cache:'no-cache'}):fetch(req,{cache:'no-cache'});
    e.respondWith(net.then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(req,cp));return r}).catch(()=>caches.match(req).then(r=>r||caches.match('index.html'))));
    return;
  }
  if(url.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$|^images\.unsplash\.com$/.test(url.hostname)){
    e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{if(r.ok||r.type==='opaque'){const cp=r.clone();caches.open(CACHE).then(c=>c.put(req,cp))}return r})));
  }
});
