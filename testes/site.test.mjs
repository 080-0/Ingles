import {test} from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {existsSync,readFileSync,readdirSync} from "node:fs";
import {execFileSync} from "node:child_process";
const raiz=new URL("../",import.meta.url),ler=f=>readFileSync(new URL(f,raiz),"utf8");
execFileSync(process.execPath,["scripts/gerar.mjs"],{cwd:raiz,env:{...process.env,GITHUB_SHA:"abcdef1234567890"}});
const store=()=>{const c={self:{},setTimeout,Date,JSON};vm.runInNewContext(ler("store.js")+";this.Store=Store",c);return c.Store},igual=(a,b)=>assert.deepEqual(JSON.parse(JSON.stringify(a)),b);
test("arquivos JavaScript sem erro de sintaxe",()=>{for(const f of readdirSync(new URL("dist/",raiz)).filter(f=>f.endsWith(".js")))new vm.Script(ler("dist/"+f),{filename:f})});
test("a publicação leva só o site, com data e commit",()=>{
 const d=readdirSync(new URL("dist/",raiz));for(const f of["README.md","testes","scripts",".github"])assert(!d.includes(f));assert(!d.some(f=>f.endsWith(".zip")));
 assert.match(ler("dist/versao.js"),/"commit":"abcdef1","data":"20/);assert.match(ler("dist/service-worker.js"),/VERSAO="abcdef1-\d{14}"/)});
test("todo arquivo citado existe e abre offline",()=>{
 const h=ler("dist/index.html"),sw=ler("dist/service-worker.js"),cache=[...sw.match(/ARQUIVOS=\[(.*?)\]/)[1].matchAll(/"([^"]+)"/g)].map(m=>m[1]);
 for(const f of cache)assert(existsSync(new URL("dist/"+f,raiz)),f);
 for(const[,u]of h.matchAll(/(?:src|href)="([^"]+)"/g)){const f=u.split("?")[0];if(/\.(js|css)$/.test(f))assert.match(u,/\?v=abcdef1-\d{14}$/);assert(f.startsWith("./"),"caminho não relativo: "+f);assert(existsSync(new URL("dist/"+f,raiz)),f);if(!f.includes("splash-"))assert(cache.includes(f),"fora do offline: "+f)}});
test("identidade do app instalado não mudou",()=>{
 const m=JSON.parse(ler("manifest.json"));igual([m.id,m.start_url,m.scope,m.display,m.lang],["./","./","./","standalone","pt-BR"]);
 for(const i of m.icons)assert(existsSync(new URL("dist/"+i.src,raiz)));
 assert.match(ler("store.js"),/APP="roteiro-ingles",V=1,KEY=APP\+":estado"/);assert.match(ler("service-worker.js"),/PREFIXO="roteiro-ingles-"/);assert.match(ler("app.js"),/register\("\.\/service-worker\.js",\{scope:"\.\/"/)});
test("roteiro completo: 12 semanas de 72 palavras",()=>{
 const c={};vm.runInNewContext(ler("data.js")+ler("content.js")+";this.W=WEEKS;this.T=TEXTS;this.B=BARREL",c);assert.equal(c.W.length,12);assert.equal(c.T.length,12);
 for(const w of c.W){assert.equal(w.v.length,6);for(const g of w.v){const p=g[1].split(";");assert.equal(p.length,12);for(const x of p)assert.equal(x.split("=").length,2,x)}}
 assert.equal(new Set(c.B.map(x=>x.id)).size,c.B.length)});
test("backup: lê o formato atual, junta e recusa arquivo estranho",()=>{
 const S=store(),a={app:"roteiro-ingles",v:1,savedAt:5,steps:{w1d1:{0:100,1:200}},mine:[{id:"a",t:"x",u:"javascript:alert(1)"}]};
 const r=S.parse(JSON.stringify(a));igual(r.steps,{w1d1:{0:100,1:200}});igual(r.mine,[]);
 igual(S.merge(r,{...a,steps:{w1d2:{0:300}}}).steps,{w1d1:{0:100,1:200},w1d2:{0:300}});assert.throws(()=>S.parse('{"x":1}'));assert.throws(()=>S.parse("oi"))});
