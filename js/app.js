// Controle do aplicativo: rotas, ações, folhas, comemorações e atualização. O visual fica em js/ui e js/telas; as regras, em js/nucleo.
import{WEEKS}from"../dados/semanas.js";import{MOMENTS,KINDS,TYPES,CATS}from"../dados/conteudos.js";
import{Store}from"./nucleo/store.js";import*as P from"./nucleo/progresso.js";import{etapas,MIN,DIAS}from"./nucleo/plano.js";import{atualizar,LISTA,FAMILIAS,valor}from"./nucleo/conquistas.js";
import{FESTA,APP}from"./textos.js";
import{ic}from"./ui/icones.js";import{eco}from"./ui/echo.js";import{animar}from"./ui/graficos.js";import{medalha}from"./ui/medalhas.js";import{detalhe}from"./ui/etapa.js";import{esc,opcoes,plural}from"./ui/componentes.js";
import{hoje}from"./telas/hoje.js";import{jornada,semana,dia,vocabulario,texto,revisar}from"./telas/jornada.js";import{tempos,imersao,tecnica,sessao}from"./telas/imersao.js";import{biblioteca,itens}from"./telas/biblioteca.js";import{progresso,conquistas,historico}from"./telas/progresso.js";import{ajustes}from"./telas/ajustes.js";
const $=i=>document.getElementById(i),view=$("view"),folha=$("sheet"),festa=$("festa"),MOVE=!matchMedia("(prefers-reduced-motion: reduce)").matches;
const FILTRO=()=>({q:"",ty:"",lv:"",cat:"",dur:"",fav:false});
let S=await Store.load(),R=P.resumo(S),salvando=Promise.resolve(),offline=false;
const ui={aba:{},f:FILTRO()};
const salvar=()=>salvando=Store.save(S).then(k=>{if(!k)aviso("Não foi possível salvar. Exporte um backup.")});
if(!S.won){atualizar(S,R);if(Object.keys(S.steps).length||S.savedAt)salvar()}
const instalado=()=>navigator.standalone===true||matchMedia("(display-mode: standalone)").matches,iOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform=="MacIntel"&&navigator.maxTouchPoints>1);
const momentos=()=>[...(S.moments||MOMENTS)].sort((a,b)=>a.h.localeCompare(b.h)),estagio=()=>Math.ceil(P.semanasCheias(S).length/3);
const ctx=()=>({S,R,ui,momentos,offline,estagio:estagio(),pedirInstalacao:!instalado()&&iOS&&!S.noInstall,pedirBackup:R.dias>0&&Date.now()-S.backupAt>14*864e5});
/* ---------- rotas ---------- */
const TK=Store.APP+":sessao",sess=()=>{const t=Store.lsGet(TK);return t&&/^w([1-9]|1[0-2])d[1-7]$/.test(t.k)&&MIN[P.partes(t.k)[1]][t.i]?t:null},gravaS=t=>Store.lsSet(TK,t);
const TELAS={hoje,jornada,semana,dia,vocabulario,texto,revisar,imersao,tempos,tecnica,biblioteca,progresso,conquistas,historico,ajustes,sessao:c=>sessao(c,sess())};
const APELIDO={semanas:"jornada",barril:"biblioteca"},ABAS=[["hoje","Hoje"],["jornada","Jornada"],["tempos","Imersão","imersao"],["biblioteca","Biblioteca"],["progresso","Progresso"]];
const RAIZ={semana:"jornada",dia:"jornada",vocabulario:"jornada",texto:"jornada",revisar:"jornada",imersao:"tempos",tecnica:"tempos",sessao:"hoje",conquistas:"progresso",historico:"progresso",ajustes:"progresso"},NIVEL={semana:1,tecnica:1,ajustes:1,conquistas:1,historico:1,dia:2,vocabulario:2,texto:2,revisar:3,sessao:3};
function rota(){let[a,b,c]=(location.hash.slice(1)||"hoje").split("-");a=APELIDO[a]||a;const n=+b,ok=n>=1&&n<=12;if(!TELAS[a])return["hoje"];
 if(["semana","texto"].includes(a))return ok?[a,n]:["jornada"];if(a=="vocabulario")return ok?[a,n,+c||1]:["jornada"];if(a=="revisar")return ok||n===0?[a,n]:["biblioteca"];if(a=="dia")return ok&&+c>=1&&+c<=7?[a,n,+c]:["jornada"];if(a=="tecnica")return[a,b];if(a=="sessao"&&!sess())return["hoje"];return[a]}
$("tabs").innerHTML=ABAS.map(t=>`<a href="#${t[0]}">${ic(t[2]||t[0])}${t[1]}</a>`).join("");
let cur=null,pos={},hist=0;
function pinta(tipo){const r=rota(),y=scrollY;if(r[0]=="revisar"&&ui.rv?.n!==r[1])rodada(r[1]);view.innerHTML=TELAS[r[0]](ctx(),...r.slice(1));animar(view);relogio();
 document.body.classList.toggle("foco",r[0]=="sessao");const raiz=RAIZ[r[0]]||r[0];[...$("tabs").children].forEach((a,i)=>{const on=ABAS[i][0]==raiz;on?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current");if(on)$("tabs").style.setProperty("--aba",i)});
 const chip=view.querySelector('.fila [aria-pressed=true]');if(chip)chip.parentNode.scrollLeft=chip.offsetLeft-24;
 if(tipo){view.className="";void view.offsetWidth;view.className=tipo;document.title=(view.querySelector("h1")?.textContent||"")+" · "+APP}else scrollTo(0,y);ui.agora=null;ui.subiu=false;ui.ecoReage=false}
function navega(){const h=location.hash||"#hoje",r=rota(),a=NIVEL[cur?.r]||0,b=NIVEL[r[0]]||0,mesma=cur&&cur.r==r[0]&&r[0]=="vocabulario";if(cur)pos[cur.h]=cur.y;if(folha.open)fechar();calar();
 if(mesma){cur={h,r:r[0],y:scrollY};return pinta()}
 pinta(!cur?"entra":b>a?"avanca":b<a?"recua":"entra");const y=cur&&b<=a?pos[h]||0:0;scrollTo(0,y);cur={h,r:r[0],y};if(teclado)view.focus({preventScroll:true})}
const ir=h=>{if(location.hash==h)pinta();else location.hash=h};
let teclado=false;addEventListener("keydown",()=>teclado=true);addEventListener("pointerdown",()=>teclado=false);
addEventListener("scroll",()=>{if(cur&&cur.h==(location.hash||"#hoje"))cur.y=scrollY},{passive:true});
if("scrollRestoration"in history)history.scrollRestoration="manual";
addEventListener("hashchange",()=>{hist++;navega()});
/* ---------- avisos, voz, cópia ---------- */
let tt;function aviso(t){const e=$("toast");e.textContent=t;e.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>e.classList.remove("on"),2000)}
function calar(){try{speechSynthesis.cancel()}catch(e){}document.querySelectorAll(".falando").forEach(x=>x.classList.remove("falando"))}
function falar(t,botao){if(!self.speechSynthesis)return aviso("Este aparelho não tem voz em inglês.");calar();const u=new SpeechSynthesisUtterance(t.replace(/\.\.\./g,"")),vs=speechSynthesis.getVoices(),us=v=>/^en[-_]US/i.test(v.lang);u.lang="en-US";u.rate=.85;const v=vs.find(v=>us(v)&&v.localService)||vs.find(us);if(v)u.voice=v;
 if(botao){botao.classList.add("falando");u.onend=u.onerror=()=>botao.classList.remove("falando");setTimeout(u.onend,Math.max(2500,t.length*120))}self._u=u;speechSynthesis.speak(u)}
async function copia(t){try{await navigator.clipboard.writeText(t);return true}catch(e){const a=document.createElement("textarea");a.value=t;a.readOnly=true;a.style.cssText="position:fixed;top:0;opacity:0";(folha.open?folha:document.body).append(a);a.select();a.setSelectionRange(0,t.length);let k=false;try{k=document.execCommand("copy")}catch(e){}a.remove();return k}}
const copiar=async t=>aviso(await copia(t)?"Copiado":"Não foi possível copiar");
/* ---------- folha de detalhes ---------- */
let saindo;
function abrir(h){clearTimeout(saindo);saindo=0;folha.classList.remove("sai");folha.style.transform="";folha.innerHTML='<div class="alca"></div>'+h;if(!folha.open)folha.showModal();folha.scrollTop=0}
function fechar(){if(!folha.open||saindo)return;folha.classList.add("sai");saindo=setTimeout(()=>{saindo=0;folha.classList.remove("sai");folha.style.transform="";folha.close()},MOVE?200:0)}
folha.addEventListener("click",e=>{if(e.target===folha)fechar()});folha.addEventListener("cancel",e=>{e.preventDefault();fechar()});
let puxa=null;folha.addEventListener("touchstart",e=>{puxa=e.target.closest(".alca")?e.touches[0].clientY:null},{passive:true});folha.addEventListener("touchmove",e=>{if(puxa!==null)folha.style.transform=`translateY(${Math.max(0,e.touches[0].clientY-puxa)}px)`},{passive:true});folha.addEventListener("touchend",e=>{if(puxa===null)return;const d=e.changedTouches[0].clientY-puxa;puxa=null;d>70?fechar():folha.style.transform=""});
function abreEtapa(k,i){const[w,d]=P.partes(k),e=etapas(w,d)[i],on=S.steps[k]?.[i];abrir(`<div style="display:flex;gap:14px;align-items:center;margin-bottom:16px"><span class="selo" style="width:50px;height:50px">${ic(e.tipo)}</span><div><h2>${esc(e.t)}</h2><p class="s p">${e.m} min. Semana ${w+1}, dia ${d+1}</p></div></div><div class="pilha revela">${detalhe(e,w,d)}</div><div class="pe"><button class="btn ${on?"sec2":""}" data-act="marcarFolha" data-k="${k}" data-i="${i}">${on?"Desmarcar":"Concluir atividade"}</button></div>`)}
/* ---------- progresso e comemorações ---------- */
// Toda mudança passa por aqui: aplica, recalcula, salva e decide qual retorno visual mostrar.
function muda(fn,{celebra=true,silencio=false}={}){const antes=R,cheiasAntes=P.semanasCheias(S);fn();R=P.resumo(S);const novas=atualizar(S,R);salvar();if(!celebra)return[];
 const cheias=P.semanasCheias(S),nova=cheias.find(x=>!cheiasAntes.includes(x)),pg=[];
 if(R.dias>antes.dias)pg.push({t:"dia",de:antes.sequencia});if(nova!==undefined)pg.push({t:"semana",w:nova,cheias});if(novas.length)pg.push({t:"conquista",novas});
 ui.subiu=R.sequencia>antes.sequencia;ui.ecoReage=R.etapas>antes.etapas;
 if(pg.length)setTimeout(()=>comemora(pg),MOVE?520:0);else if(!silencio&&ui.subiu&&R.sequencia>1)aviso(`${R.sequencia} dias seguidos`);return pg}
const PAG={
 dia:p=>`${eco({estado:"comemorando",estagio:estagio(),anel:{id:"festa",p:1},anima:"vibra",raios:true})}<h1>${FESTA.dia[0]}</h1><p>${FESTA.dia[1]}</p><div class="sq num">${ic("chama")}<span data-conta="${R.sequencia}" data-de="${p.de}">${p.de}</span><span style="font-size:17px;font-weight:600">${plural(R.sequencia,"dia seguido","dias seguidos")}</span></div>`,
 semana:p=>{const f=p.cheias.length==12?FESTA.final:FESTA.semana(p.w+1);return`${eco({estado:"evoluindo",estagio:estagio(),cheias:p.cheias,nova:p.w,anima:"vibra",raios:true})}<h1>${f[0]}</h1><p>${f[1]}</p><p>${p.cheias.length} de 12</p>`},
 conquista:p=>`${eco({estado:"evoluindo",estagio:estagio(),anima:"reage"})}<h1>${FESTA.conquista(p.novas.length)}</h1><div class="medalhas">${p.novas.slice(0,6).map(c=>medalha(c,R,true,true)).join("")}</div>`};
let fila=[];
function comemora(pg){if(folha.open){clearTimeout(saindo);saindo=0;folha.classList.remove("sai");folha.close()}fila=pg;pagina()}
function pagina(){const p=fila.shift();if(!p){if(festa.open)festa.close();return pinta()}festa.innerHTML=`<div class="meio">${PAG[p.t](p)}</div><button class="btn" data-act="segue">Continuar</button>`;if(!festa.open)festa.showModal();animar(festa);const c=festa.querySelector("[data-conta]");if(c)setTimeout(()=>{c.textContent=c.dataset.conta;c.style.cssText="display:inline-block;animation:salta .42s cubic-bezier(.3,1.55,.5,1)"},MOVE?650:0)}
festa.addEventListener("cancel",e=>{e.preventDefault();pagina()});
const marcaEtapa=(k,i,on)=>{if(on)(S.steps[k]=S.steps[k]||{})[i]=Date.now();else{delete S.steps[k][i];if(!Object.keys(S.steps[k]).length)delete S.steps[k]}};
/* ---------- sessão guiada: baseada em horário, resiste ao bloqueio de tela ---------- */
function comeca(k){const[w,d]=P.partes(k),i=P.falta(S,w,d);if(i<0)return;const o=sess();ui.ecoReage=true;if(!(o&&o.k==k&&o.i==i))gravaS({k,i,end:Date.now()+MIN[d][i]*6e4,left:0});else if(!o.end)gravaS({...o,end:Date.now()+o.left,left:0});ir("#sessao")}
function relogio(){const c=$("clock"),t=sess();if(!c||!t)return;const tudo=MIN[P.partes(t.k)[1]][t.i]*60,r=Math.max(0,Math.ceil((t.end?t.end-Date.now():t.left)/1000)),x=Math.floor(r/60)+":"+String(r%60).padStart(2,"0");
 const a=view.querySelector(".sessao .v");if(a){const p=1-r/tudo;a.dataset.p=p;a.style.strokeDashoffset=100-p*100;a.style.opacity=p?1:0}
 if(c.textContent!=x){c.textContent=x;if(!r&&t.end)aviso("Tempo da etapa concluído")}}
setInterval(relogio,500);
/* ---------- revisão de vocabulário ---------- */
function rodada(n){const at=P.semanaAtual(S),alvo=n?[n-1]:[...Array(at+1).keys()],tudo=[];for(const w of alvo)WEEKS[w].v.forEach((g,b)=>g[1].split(";").forEach((x,j)=>{const[e,p]=x.split("=");tudo.push({e,p,c:`w${w+1}b${b}`,j,sei:!!((S.known[`w${w+1}b${b}`]||0)&1<<j)})}));
 let l=tudo.filter(x=>!x.sei);if(!l.length&&n)l=tudo;for(let i=l.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[l[i],l[j]]=[l[j],l[i]]}ui.rv={n,fila:l.slice(0,12),i:0,ok:0,virou:false}}
/* ---------- backup ---------- */
const despeja=()=>JSON.stringify({...S,exportadoEm:new Date().toISOString()},null,1);
async function exportar(){const t=despeja(),n="backup-ingles-"+P.hoje()+".json",ok=()=>{S.backupAt=Date.now();salvar();pinta();aviso("Backup exportado")};
 try{const f=new File([t],n,{type:"application/json"});if(iOS&&navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return ok()}}catch(e){if(e.name=="AbortError")return}
 const a=document.createElement("a"),u=URL.createObjectURL(new Blob([t],{type:"application/json"}));a.href=u;a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);ok()}
let chegando=null;
function recebe(t){try{chegando=Store.parse(t)}catch(e){return abrir(`<h2>Backup não importado</h2><p style="margin:10px 0 16px">${esc(e.message)} Seus dados atuais continuam intactos.</p><button class="btn" data-act="fechar">Fechar</button>`)}
 const n=P.resumo(chegando).etapas;abrir(`<h2>Importar backup</h2><p style="margin:10px 0 16px">Salvo em ${chegando.savedAt?new Date(chegando.savedAt).toLocaleString("pt-BR",{dateStyle:"long",timeStyle:"short"}):"data desconhecida"}, com ${n} ${plural(n,"atividade concluída","atividades concluídas")}.</p><button class="btn" data-act="juntar">Juntar com o que já tenho</button><button class="btn sec2" data-act="substituir">Substituir meus dados</button><button class="btn sec2" data-act="fechar">Cancelar</button>`)}
async function aplica(s,msg){S=s;R=P.resumo(S);S.won=S.won||null;atualizar(S,R);await salvar();chegando=null;fechar();tema();pinta();aviso(msg)}
/* ---------- atualização do aplicativo ---------- */
// Troca só os arquivos deste aplicativo. Outros sites do mesmo endereço github.io ficam intactos.
async function atualizarApp(){
 if(!navigator.onLine)return aviso("Conecte-se à internet para atualizar.");
 aviso("Atualizando...");await salvando;const base=new URL("./",location.href).href;
 try{const t=await fetch(base+"service-worker.js",{cache:"no-store"});if(!t.ok)throw Error(t.status)}catch(e){return aviso("Não foi possível baixar agora. Tente mais tarde.")}
 try{const r=await navigator.serviceWorker?.getRegistration(base);if(r&&r.scope===base)await r.unregister();
  if(self.caches)for(const k of await caches.keys())if(k.startsWith(Store.APP+"-"))await caches.delete(k)}catch(e){}
 try{await fetch(base,{cache:"reload"})}catch(e){}
 try{sessionStorage.setItem(Store.APP+":manual","1")}catch(e){}
 location.reload()}
/* ---------- ações dos botões ---------- */
const form=(tipo,corpo,id="")=>`<form data-form="${tipo}" data-id="${id}">${corpo}<button type="button" class="btn sec2" data-act="fechar">Cancelar</button></form>`;
const ACT={
 voltar(b,e){if(history.length>1&&hist>0){e.preventDefault();history.back()}},
 troca(b,e){e.preventDefault();location.replace(b.getAttribute("href"))},
 eco(b){const w=WEEKS[P.semanaAtual(S)],f=w.s[(ui.nf=((ui.nf??-1)+1)%w.s.length)].split("=");b.classList.remove("reage");void b.offsetWidth;b.classList.add("reage");falar(f[0]);aviso(f[0])},
 marcar(b){const{k,i}=b.dataset,on=b.getAttribute("aria-checked")!="true";ui.agora=on?k+i:null;muda(()=>marcaEtapa(k,+i,on),{celebra:on});pinta()},
 etapa(b){abreEtapa(b.dataset.k,+b.dataset.i)},
 marcarFolha(b){const{k,i}=b.dataset,on=!S.steps[k]?.[i];ui.agora=on?k+i:null;fechar();muda(()=>marcaEtapa(k,+i,on),{celebra:on});pinta()},
 marcarDia(b){const k=b.dataset.k,[,d]=P.partes(k);muda(()=>MIN[d].forEach((_,i)=>{if(!S.steps[k]?.[i])marcaEtapa(k,i,true)}));pinta()},
 desmarcarDia(b){muda(()=>delete S.steps[b.dataset.k],{celebra:false});pinta()},
 adiantar(){ui.adiantar=true;pinta();scrollTo(0,0)},entendi(){S.noInstall=true;salvar();pinta()},
 sessao(b){comeca(b.dataset.k)},
 pausar(){const t=sess();gravaS(t.end?{...t,left:Math.max(0,t.end-Date.now()),end:0}:{...t,end:Date.now()+t.left,left:0});pinta()},
 concluirEtapa(){const t=sess(),[w,d]=P.partes(t.k);if(!S.steps[t.k]?.[t.i])muda(()=>marcaEtapa(t.k,t.i,true),{silencio:true});const i=P.falta(S,w,d);if(i<0){gravaS(null);ui.adiantar=false;location.replace("#hoje")}else{gravaS({k:t.k,i,end:Date.now()+MIN[d][i]*6e4,left:0});pinta("avanca");scrollTo(0,0)}},
 segue:()=>pagina(),
 ouvi(b){const m=momentos().find(x=>x.id==b.dataset.id),k=P.hoje(),on=!S.listen[k]?.[m.id];if(on)ui.agora="m"+m.id;const pg=muda(()=>{const o=S.listen[k]=S.listen[k]||{};if(on)o[m.id]={m:m.m,n:m.n};else{delete o[m.id];if(!Object.keys(o).length)delete S.listen[k]}},{celebra:on});if(on&&!pg.length)aviso(`${m.m} min de escuta`);pinta()},
 momento(b){const m=momentos().find(x=>x.id==b.dataset.id)||{id:"",n:"",h:"18:00",m:10,k:"facil"};abrir(`<h2 style="margin-bottom:14px">${m.id?"Editar momento":"Novo momento"}</h2>`+form("momento",`<label class="f">Quando<input id="mn" required maxlength="60" value="${esc(m.n)}" placeholder="Ex.: caminhada"></label><div class="duas"><label class="f">Horário<input id="mh" type="time" required value="${m.h}"></label><label class="f">Minutos<input id="mm" type="number" inputmode="numeric" min="1" max="240" required value="${m.m}"></label></div><label class="f">Conteúdo recomendado<select id="mk">${opcoes(KINDS,m.k)}</select></label><button class="btn">Salvar</button>${m.id?`<button type="button" class="btn sec2" data-act="tiraMomento" data-id="${m.id}">Remover momento</button>`:""}`,m.id))},
 tiraMomento(b){S.moments=momentos().filter(x=>x.id!=b.dataset.id);salvar();fechar();pinta()},
 extra(b){const pg=muda(()=>S.extra.push({t:Date.now(),m:+b.dataset.m,n:b.dataset.n}),{silencio:true});if(!pg.length)aviso(`${b.dataset.m} min extras registrados`)},
 leu(b){const n=b.dataset.n,on=!S.read[n],pg=muda(()=>{on?S.read[n]=Date.now():delete S.read[n]},{celebra:on});pinta();if(on&&!pg.length)aviso("Leitura concluída")},
 rodada(){rodada(ui.rv.n);pinta("entra")},virar(){if(!ui.rv.virou){ui.rv.virou=true;pinta()}},
 nota(b){const r=ui.rv,c=r.fila[r.i],on=b.dataset.v=="1";muda(()=>{const v=(S.known[c.c]||0)&~(1<<c.j)|(on?1<<c.j:0);if(v)S.known[c.c]=v;else delete S.known[c.c]},{celebra:on,silencio:true});r.ok+=on;r.i++;r.virou=false;pinta("avanca");scrollTo(0,0)},
 estagio(b){const v=+b.dataset.v,at=ui.estagio??Math.floor(P.semanaAtual(S)/3);ui.estagio=v===at?-1:v;pinta()},aba(b){ui.aba[rota()[1]]=b.dataset.v;pinta()},periodo(b){ui.per=b.dataset.v;pinta()},mes(b){ui.mes=Math.min(0,(ui.mes||0)+ +b.dataset.v);pinta()},maisHist(){ui.hist=(ui.hist||10)+20;pinta()},
 medalha(b){const c=LISTA.find(x=>x.id==b.dataset.id),f=FAMILIAS[c.f],g=S.won?.[c.id];if(festa.open)return;abrir(`<div style="display:grid;justify-items:center;text-align:center;gap:10px;padding:8px 0 18px"><div style="width:120px">${medalha(c,R,!!g)}</div><p>${g?`Conquistada em ${new Date(g).toLocaleDateString("pt-BR",{day:"numeric",month:"long",year:"numeric"})}.`:f.como}</p><p class="s p">Meta: ${c.meta} ${c.meta==1?f.u.replace("semanas","semana").replace("leituras","leitura").replace("práticas","prática"):f.u}. Você tem ${valor(c,R)}.</p></div><button class="btn sec2" data-act="fechar">Fechar</button>`)},
 tipo(b){ui.f.ty=b.dataset.v;pinta();scrollTo(0,0)},favoritos(b){ui.f.fav=!!b.dataset.v;pinta();scrollTo(0,0)},
 filtros(){const f=ui.f;abrir(`<h2 style="margin-bottom:14px">Filtros</h2>`+form("filtros",`<label class="f">Nível<select id="fl">${opcoes({"":"Todos",A1:"A1",A2:"A2",B1:"B1",B2:"B2"},f.lv)}</select></label><label class="f">Categoria<select id="fc">${opcoes(Object.fromEntries([["","Todas"],...CATS.map(c=>[c,c])]),f.cat)}</select></label><label class="f">Duração<select id="fd">${opcoes({"":"Todas",s:"Até 5 min",m:"6 a 14 min",l:"15 min ou mais"},f.dur)}</select></label><label class="f">Mostrar<select id="ff">${opcoes({"":"Tudo",1:"Só favoritos"},f.fav?"1":"")}</select></label><button class="btn">Aplicar</button><button type="button" class="btn sec2" data-act="limpar">Limpar filtros</button>`))},
 limpar(){ui.f=FILTRO();fechar();pinta()},
 adicionar(){abrir(`<h2 style="margin-bottom:14px">Adicionar à biblioteca</h2>`+form("adicionar",`<label class="f">Título<input id="at" required maxlength="120"></label><label class="f">Link<input id="au" type="url" inputmode="url" autocapitalize="off" required placeholder="https://"></label><div class="duas"><label class="f">Tipo<select id="ay">${opcoes(TYPES)}</select></label><label class="f">Nível<select id="al">${opcoes({A1:"A1",A2:"A2",B1:"B1",B2:"B2"})}</select></label><label class="f">Categoria<select id="ac">${opcoes(Object.fromEntries(CATS.map(c=>[c,c])))}</select></label><label class="f">Minutos<input id="ad" type="number" inputmode="numeric" min="1" max="240" value="10" required></label></div><button class="btn">Adicionar</button>`))},
 remover(b){S.mine=S.mine.filter(x=>x.id!=b.dataset.id);delete S.fav[b.dataset.id];salvar();pinta();aviso("Removido da biblioteca")},
 favorito(b){const k=b.dataset.id,on=!S.fav[k];if(on)S.fav[k]=1;else delete S.fav[k];salvar();b.setAttribute("aria-pressed",on);if(MOVE&&on)b.firstElementChild.animate([{transform:"scale(.6)"},{transform:"scale(1.25)"},{transform:"scale(1)"}],{duration:320,easing:"ease-out"});if(ui.f.fav)pinta()},
 ocultar(){ui.oculta=!ui.oculta;pinta()},
 anki(b){const v=WEEKS[b.dataset.w].v,g=b.dataset.g;copiar((g===undefined?v:[v[g]]).flatMap(x=>x[1].split(";").slice(0,5)).map(x=>x.replace("=","\t")).join("\n"))},
 copiarAcima(b){copiar(b.previousElementSibling.textContent)},
 tema(b){S.theme=b.dataset.v;salvar();tema();pinta()},
 exportar,importar(){$("file").click()},copiarBackup(){copiar(despeja())},
 colar(){abrir('<h2 style="margin-bottom:14px">Colar backup</h2>'+form("colar",'<label class="f">Texto do backup<textarea id="pt" rows="6" required autocapitalize="off" autocorrect="off" spellcheck="false"></textarea></label><button class="btn">Continuar</button>'))},
 juntar(){Store.keepUndo(S);aplica(Store.merge(S,chegando),"Backup importado")},substituir(){Store.keepUndo(S);aplica(chegando,"Backup importado")},
 desfazer(){const u=Store.undo();if(!u)return;Store.dropUndo();aplica(Store.normalize(u),"Importação desfeita")},
 fechar,atualizar:atualizarApp
};
const ENVIO={
 momento(id,v){const m={id:id||"m"+Date.now(),n:v("mn")||"Momento",h:v("mh")||"12:00",m:+v("mm")||10,k:v("mk")};S.moments=[...momentos().filter(x=>x.id!=id),m];salvar();fechar();pinta();aviso("Momento salvo")},
 adicionar(id,v){if(!/^https?:\/\//i.test(v("au")))return aviso("Use um link que comece com https://");S.mine.unshift({id:"c"+Date.now(),t:v("at"),u:v("au"),ty:v("ay"),lv:v("al"),cat:v("ac"),dur:+v("ad")||10,w:"Adicionado por você"});salvar();fechar();ui.f={...FILTRO(),ty:v("ay")};pinta();aviso("Adicionado à biblioteca")},
 filtros(id,v){Object.assign(ui.f,{lv:v("fl"),cat:v("fc"),dur:v("fd"),fav:!!v("ff")});fechar();pinta()},
 colar(id,v){recebe(v("pt"))}
};
document.addEventListener("click",e=>{const s=e.target.closest("[data-say]");if(s){if(s.classList.contains("pal"))s.classList.toggle("ver");return falar(s.dataset.say,s)}
 const b=e.target.closest("[data-act]");if(b)return ACT[b.dataset.act](b,e);
 const a=e.target.closest("a");if(!a)return;if(a.target=="_blank"&&!navigator.onLine){e.preventDefault();return aviso("Este conteúdo precisa de internet.")}
 if(a.getAttribute("href")==(location.hash||"#hoje"))scrollTo({top:0,behavior:MOVE?"smooth":"auto"});if(folha.contains(a)&&a.target!="_blank")fechar()});
document.addEventListener("input",e=>{if(e.target.id=="busca"){ui.f.q=e.target.value;$("itens").innerHTML=itens(ctx())}});
document.addEventListener("change",e=>{if(e.target.id=="file"){const x=e.target.files[0];e.target.value="";if(x){const r=new FileReader;r.onload=()=>recebe(r.result);r.onerror=()=>aviso("Não foi possível ler o arquivo.");r.readAsText(x)}}});
document.addEventListener("submit",e=>{e.preventDefault();ENVIO[e.target.dataset.form](e.target.dataset.id,i=>$(i).value.trim())});
/* ---------- aparência e ciclo de vida ---------- */
const escuro=matchMedia("(prefers-color-scheme: dark)");
function tema(){const d=S.theme=="dark"||S.theme=="auto"&&escuro.matches;document.documentElement.dataset.theme=d?"dark":"light";const c=getComputedStyle(document.documentElement).getPropertyValue("--fundo").trim();document.querySelectorAll('meta[name="theme-color"]').forEach(x=>x.content=c)}
escuro.addEventListener?escuro.addEventListener("change",tema):escuro.addListener(tema);
// outra aba aberta: usa sempre o dado mais novo
addEventListener("storage",async e=>{if(e.key==Store.KEY){S=await Store.load();R=P.resumo(S);tema();pinta()}});
let visto=P.hoje();document.addEventListener("visibilitychange",()=>{if(document.hidden)return;if(visto!=P.hoje()){visto=P.hoje();ui.adiantar=false;R=P.resumo(S);if(!folha.open&&!festa.open)pinta()}relogio()});
addEventListener("online",()=>{aviso("Conexão de volta");procurar()});addEventListener("offline",()=>aviso("Sem internet. Seu progresso continua sendo salvo."));
tema();navega();$("splash").classList.add("off");setTimeout(()=>$("splash").remove(),500);
navigator.storage?.persist?.().catch(()=>{});
let rolagem=0,manual=false;try{rolagem=Number(sessionStorage.getItem(Store.APP+":rolagem"));manual=!!sessionStorage.getItem(Store.APP+":manual");sessionStorage.removeItem(Store.APP+":rolagem");sessionStorage.removeItem(Store.APP+":manual")}catch(e){}
if(rolagem)scrollTo(0,rolagem-1);if(rolagem||manual)aviso("Aplicativo atualizado");
/* ---------- service worker: baixa a versão nova sozinho e recarrega uma única vez ---------- */
let reg=null;
function procurar(){if(reg&&navigator.onLine)reg.update().catch(()=>{})}
if("serviceWorker"in navigator){
 const sw=navigator.serviceWorker,inicio=Date.now();let tinha=!!sw.controller,recarregou=false,pendente=false;
 const ocupado=()=>folha.open||festa.open||/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||"");
 async function recarregar(){if(recarregou)return;if(ocupado()){pendente=true;return}recarregou=true;await salvando;try{sessionStorage.setItem(Store.APP+":rolagem",Math.round(scrollY)+1)}catch(e){}location.reload()}
 sw.addEventListener("controllerchange",()=>{if(tinha&&!(manual&&Date.now()-inicio<15e3))recarregar();tinha=true});
 const retomar=()=>setTimeout(()=>{if(pendente)recarregar()},700);
 folha.addEventListener("close",retomar);festa.addEventListener("close",retomar);document.addEventListener("focusout",retomar);
 document.addEventListener("visibilitychange",()=>{if(document.visibilityState=="visible")procurar()});
 setInterval(procurar,30*6e4);
 try{reg=await sw.register("./service-worker.js",{scope:"./",updateViaCache:"none"});procurar();
 await sw.ready;offline=true;if(rota()[0]=="ajustes")pinta()}catch(e){console.warn("Modo offline indisponível",e)}}
