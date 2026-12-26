// Ao mudar qualquer arquivo do app, troque a VERSAO. Os dados do usuário ficam no IndexedDB e não são tocados aqui.
const VERSAO="1.0.0",PREFIXO="roteiro-ingles-",CACHE=PREFIXO+VERSAO;
const ARQUIVOS=["./index.html","./app.css","./data.js","./content.js","./store.js","./app.js","./manifest.json","./icon-32.png","./icon-180.png","./icon-192.png","./icon-512.png","./icon-maskable-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQUIVOS.map(a=>new Request(a,{cache:"reload"}))))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIXO)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("message",e=>{if(e.data==="ativar")self.skipWaiting()});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=="GET"||!u.href.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(CACHE).then(async c=>{
  const achado=await c.match(r.mode==="navigate"?"./index.html":r,{ignoreSearch:true});
  if(achado)return achado;
  return fetch(r)}))});
