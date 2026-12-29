// Guarda la app para usarla sin internet. Con internet siempre busca primero la versión nueva.
const C='cada-manana';
const BASE=['./','index.html','manifest.webmanifest','icono-192.png','icono-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;
  if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  e.respondWith((async()=>{const c=await caches.open(C);
    try{const n=await fetch(r);if(n.ok)c.put(r,n.clone());return n}
    catch(_){return(await c.match(r,{ignoreSearch:true}))||(r.mode==='navigate'&&await c.match('index.html'))||new Response('',{status:503})}})())});
