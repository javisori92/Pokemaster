const CACHE='pokemaster-aventura-v1-dd1355431ee3';
const scope=new URL(self.registration.scope);
const files=['./','./pokemaster-180.png','./pokemaster-192.png','./pokemaster-512.png','./pokemaster.webmanifest'].map(x=>new URL(x,scope).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(files.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('pokemaster-aventura-v1-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 if(req.mode==='navigate'&&(u.pathname===scope.pathname||u.pathname===scope.pathname+'index.html')){
   event.respondWith(fetch(req).then(response=>response.ok?response:caches.match(files[0]).then(cached=>cached||response)).catch(()=>caches.match(files[0])));
 }else if(files.slice(1).includes(u.href))event.respondWith(caches.match(req).then(cached=>cached||fetch(req)));
});
