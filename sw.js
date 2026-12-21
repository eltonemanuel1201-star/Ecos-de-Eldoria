// Com internet: pega a versão mais nova. Sem internet: usa a última guardada.
const C='eldoria';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','icon-192.png','icon-512.png'].map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||!(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.host)))return;
 e.respondWith(fetch(r.url,{cache:'no-cache'}).then(res=>{
  if(res.ok){const copy=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,copy)))}
  return res;
 }).catch(async()=>(await caches.match(r))||(r.mode==='navigate'?caches.match('./'):Response.error())));
});
