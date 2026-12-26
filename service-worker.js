// A VERSAO é trocada a cada publicação por scripts/gerar.mjs. Os dados do usuário ficam no IndexedDB e não são tocados aqui.
const VERSAO="local",PREFIXO="roteiro-ingles-",CACHE=PREFIXO+VERSAO;
const ARQUIVOS=["./index.html","./versao.js","./manifest.json","./css/base.css","./css/componentes.css","./css/movimento.css","./css/telas.css","./css/tokens.css","./dados/conteudos.js","./dados/semanas.js","./js/app.js","./js/nucleo/conquistas.js","./js/nucleo/plano.js","./js/nucleo/progresso.js","./js/nucleo/store.js","./js/telas/ajustes.js","./js/telas/biblioteca.js","./js/telas/hoje.js","./js/telas/imersao.js","./js/telas/jornada.js","./js/telas/progresso.js","./js/textos.js","./js/ui/componentes.js","./js/ui/echo.js","./js/ui/etapa.js","./js/ui/graficos.js","./js/ui/icones.js","./js/ui/medalhas.js","./icon-32.png","./icon-180.png","./icon-192.png","./icon-512.png","./icon-maskable-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQUIVOS.map(a=>new Request(a+"?v="+VERSAO,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIXO)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Botão "Atualizar agora" da versão 1.0.0, que ainda pode estar aberta no aparelho.
self.addEventListener("message",e=>{if(e.data==="ativar")e.waitUntil(self.skipWaiting().then(()=>e.source&&e.source.navigate&&e.source.navigate(e.source.url)).catch(()=>{}))});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=="GET"||!u.href.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(CACHE).then(async c=>{
  const achado=await c.match(r.mode==="navigate"?"./index.html":r,{ignoreSearch:true});
  // no-store: impede o Safari de reaproveitar da memória a página de uma versão anterior.
  if(achado&&r.mode==="navigate")return new Response(achado.body,{status:200,headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}});
  if(achado)return achado;
  return fetch(r)}))});
