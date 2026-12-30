const C='gestock-v5',F=['./','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Copie locale d'abord (ouverture immédiate, même sans réseau), mise à jour en arrière-plan
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 const cle=q.mode==='navigate'?'./':q;
 e.respondWith(caches.open(C).then(async c=>{const local=await c.match(cle,{ignoreSearch:true});
  const reseau=fetch(q.mode==='navigate'?'./':q).then(async r=>{if(r.ok&&!r.redirected)await c.put(cle,r.clone());return r});
  if(local){e.waitUntil(reseau.catch(()=>{}));return local}return reseau}))});
