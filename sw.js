// Vizor Block Model: guarda la aplicación para usarla sin internet.
// No envía ni recibe datos del usuario: los modelos se procesan solo en el computador.
const V="vizor-202612301204",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-512.png","favicon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// La página principal se pide primero a internet (así llegan las versiones nuevas) y, sin conexión, se usa la guardada.
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(r.mode==="navigate"){e.respondWith((async()=>{try{const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),6000);const n=await fetch(r,{signal:ctl.signal});clearTimeout(t);
      if(n.ok){const c=await caches.open(V);c.put("index.html",n.clone())}return n}catch(_){return(await caches.match("index.html"))||(await caches.match("./"))||Response.error()}})());return}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(n=>{if(n.ok){const c=n.clone();caches.open(V).then(x=>x.put(r,c))}return n})))});
