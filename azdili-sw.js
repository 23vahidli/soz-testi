const C='azdili-v2',U=['azdili.html','icon-192.png','icon-512.png','icon-180.png','azdili.webmanifest','https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(U.map(u=>fetch(u,{mode:u.startsWith('http')?'no-cors':'same-origin'}).then(r=>c.put(u,r)).catch(()=>{}))) ).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.pathname.endsWith('/azdili.html')){e.respondWith(fetch(r).then(x=>{const y=x.clone();caches.open(C).then(c=>c.put('azdili.html',y));return x}).catch(()=>caches.match('azdili.html')));return}
 if(u.hostname==='cdn.jsdelivr.net'||U.some(p=>u.pathname.endsWith('/'+p))){e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(x=>{const y=x.clone();caches.open(C).then(c=>c.put(r,y));return x})))}});
