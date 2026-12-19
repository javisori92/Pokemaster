const CACHE='pokemaster-aventura-v1-4e1ec396f680';
const scope=new URL(self.registration.scope);
const files=['./','./preguntas.html','./pokemaster-180.png','./pokemaster-192.png','./pokemaster-512.png','./pokemaster.webmanifest'].map(x=>new URL(x,scope).href);
const pages=new Map([[scope.pathname,files[0]],[scope.pathname+'index.html',files[0]],[scope.pathname+'preguntas.html',files[1]]]);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(files.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('pokemaster-aventura-v1-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 const fallback=pages.get(u.pathname);
 if(req.mode==='navigate'&&fallback){
   event.respondWith(fetch(req).then(response=>response.ok?response:caches.match(fallback).then(cached=>cached||response)).catch(()=>caches.match(fallback)));
 }else if(files.slice(2).includes(u.href))event.respondWith(caches.match(req).then(cached=>cached||fetch(req)));
});
