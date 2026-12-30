// Busca primero la versión nueva; sin internet usa la copia guardada.
const C="nubity-v1", A=["./","index.html","manifest.webmanifest","nubity-icono-192.png","nubity-icono-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||!r.url.startsWith(self.location.origin))return;
  e.respondWith(fetch(r).then(x=>{if(x.ok){const k=x.clone();caches.open(C).then(c=>c.put(r,k))}return x}).catch(()=>caches.match(r).then(x=>x||caches.match("./"))))});
