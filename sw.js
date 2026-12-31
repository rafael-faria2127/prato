const C='dieta-v16',F=['./','index.html','dados.js','receitas.js','banco.js','busca.js','comidas.js','separar.js','ia.js','diario.js','app.js','nuvem.js','precos.json','montserrat.woff2','manifest.webmanifest','icon-192.png','icon-512.png','instalar.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('dieta-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
/* com internet pega a versão nova; sem internet usa a guardada */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
