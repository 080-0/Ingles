// Dados do usuário: IndexedDB + cópia em localStorage. O service worker nunca toca aqui.
// Para mudar o formato no futuro: aumente V e converta em normalize(); nunca apague a chave.
export const Store=(()=>{
const APP="roteiro-ingles",V=1,KEY=APP+":estado",UNDO=APP+":antes-da-importacao";
const obj=x=>x&&typeof x==="object"&&!Array.isArray(x)?x:{},str=(x,n=200)=>typeof x==="string"?x.slice(0,n):"",num=(x,a,b,d)=>Number.isFinite(+x)&&x!==null&&x!==""?Math.min(b,Math.max(a,+x)):d;
const okDay=k=>/^w([1-9]|1[0-2])d[1-7]$/.test(k),okDate=k=>/^\d{4}-\d\d-\d\d$/.test(k),okId=k=>/^[\w-]{1,40}$/.test(k)&&k!=="__proto__";
const blank=()=>({app:APP,v:V,savedAt:0,steps:{},listen:{},extra:[],moments:null,mine:[],fav:{},theme:"auto",backupAt:0,noInstall:false,known:{},read:{},won:null});
function normalize(r){r=obj(r);const s=blank();
 s.savedAt=num(r.savedAt,0,9e15,0);s.backupAt=num(r.backupAt,0,9e15,0);s.noInstall=!!r.noInstall;s.theme=["auto","light","dark"].includes(r.theme)?r.theme:"auto";
 for(const[k,v]of Object.entries(obj(r.steps)))if(okDay(k)){const o={};for(const[i,t]of Object.entries(obj(v)))if(/^[0-3]$/.test(i)&&num(t,1,9e15,0))o[i]=+t;if(Object.keys(o).length)s.steps[k]=o}
 for(const[d,v]of Object.entries(obj(r.listen)))if(okDate(d)){const o={};for(const[i,x]of Object.entries(obj(v)))if(okId(i))o[i]={m:num(x&&x.m,1,240,5),n:str(x&&x.n,60)};if(Object.keys(o).length)s.listen[d]=o}
 if(Array.isArray(r.extra))s.extra=r.extra.slice(0,5000).filter(x=>x&&num(x.t,1,9e15,0)).map(x=>({t:+x.t,m:num(x.m,1,240,5),n:str(x.n,60)}));
 if(Array.isArray(r.moments))s.moments=r.moments.slice(0,30).filter(x=>x&&okId(String(x.id))).map(x=>({id:String(x.id),n:str(x.n,60)||"Momento",h:/^([01]\d|2[0-3]):[0-5]\d$/.test(x.h)?x.h:"12:00",m:num(x.m,1,240,10),k:["licao","facil","facil2","texto","mundo"].includes(x.k)?x.k:"facil"}));
 if(Array.isArray(r.mine))s.mine=r.mine.slice(0,500).filter(x=>x&&okId(String(x.id))&&/^https?:\/\//i.test(x.u)).map(x=>({id:String(x.id),t:str(x.t,120)||"Sem título",u:str(x.u,2000),ty:["video","podcast","serie","texto"].includes(x.ty)?x.ty:"video",lv:["A1","A2","B1","B2"].includes(x.lv)?x.lv:"A1",cat:str(x.cat,40)||"Dia a dia",dur:num(x.dur,1,240,10),w:"Adicionado por você"}));
 for(const k of Object.keys(obj(r.fav)))if(okId(k)&&r.fav[k])s.fav[k]=1;
 // vocabulário já dominado: "w1b0" = bloco 1 da semana 1, um bit por palavra. Leituras e conquistas guardam a data.
 for(const[k,v]of Object.entries(obj(r.known)))if(/^w([1-9]|1[0-2])b[0-5]$/.test(k)&&Number.isInteger(v)&&v>0&&v<4096)s.known[k]=v;
 for(const[k,v]of Object.entries(obj(r.read)))if(/^([1-9]|1[0-2])$/.test(k)&&num(v,1,9e15,0))s.read[k]=+v;
 if(r.won&&typeof r.won==="object"){s.won={};for(const[k,v]of Object.entries(obj(r.won)))if(okId(k)&&num(v,1,9e15,0))s.won[k]=+v}
 return s}
let dbp;
const db=()=>dbp||(dbp=new Promise((ok,no)=>{if(!self.indexedDB)return no(Error("sem IndexedDB"));const q=indexedDB.open(APP,1);q.onupgradeneeded=()=>{if(!q.result.objectStoreNames.contains("kv"))q.result.createObjectStore("kv")};q.onsuccess=()=>{q.result.onclose=()=>{dbp=null};ok(q.result)};q.onerror=()=>{dbp=null;no(q.error)}}));
const idb=async(mode,f)=>{const d=await db();return new Promise((ok,no)=>{const t=d.transaction("kv",mode),r=f(t.objectStore("kv"));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})};
const lsGet=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
async function load(){let a=null,b=lsGet(KEY);try{a=await Promise.race([idb("readonly",s=>s.get("estado")),new Promise((_,n)=>setTimeout(()=>n(Error("tempo")),3000))])}catch(e){dbp=null}
 return normalize([a,b].filter(Boolean).sort((x,y)=>(y.savedAt||0)-(x.savedAt||0))[0])}
async function save(s){s.savedAt=Math.max(Date.now(),s.savedAt+1);const c=JSON.parse(JSON.stringify(s)),l=lsSet(KEY,c);try{await idb("readwrite",o=>o.put(c,"estado"));return true}catch(e){dbp=null;return l}}
function parse(t){let r;try{r=JSON.parse(t)}catch(e){throw Error("O arquivo não é um JSON válido.")}
 if(!r||r.app!==APP)throw Error("Este arquivo não é um backup do Roteiro de inglês.");
 if(!(r.v>=1))throw Error("Backup sem versão reconhecida.");if(r.v>V)throw Error("Este backup veio de uma versão mais nova. Atualize o aplicativo antes.");return normalize(r)}
function merge(a,b){const s=normalize(a);b=normalize(b);
 for(const k in b.steps){s.steps[k]=s.steps[k]||{};for(const i in b.steps[k])s.steps[k][i]=Math.min(s.steps[k][i]||9e15,b.steps[k][i])}
 for(const d in b.listen)s.listen[d]={...b.listen[d],...s.listen[d]};
 const e=new Set(s.extra.map(x=>x.t+x.n));s.extra.push(...b.extra.filter(x=>!e.has(x.t+x.n)));const u=new Set(s.mine.map(x=>x.u));s.mine.push(...b.mine.filter(x=>!u.has(x.u)));
 s.moments=s.moments||b.moments;s.fav={...b.fav,...s.fav};
 for(const k in b.known)s.known[k]=(s.known[k]||0)|b.known[k];s.read={...b.read,...s.read};s.won=s.won||b.won?{...b.won,...s.won}:null;return s}
return{load,save,parse,merge,normalize,blank,KEY,keepUndo:s=>lsSet(UNDO,s),undo:()=>lsGet(UNDO),dropUndo:()=>{try{localStorage.removeItem(UNDO)}catch(e){}},lsGet,lsSet,APP}
})();
