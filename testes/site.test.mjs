import{test}from"node:test";import assert from"node:assert/strict";import{createHash}from"node:crypto";
import{existsSync,readFileSync,readdirSync}from"node:fs";import{execFileSync}from"node:child_process";
import{WEEKS}from"../dados/semanas.js";import{BARREL,TEXTS,TECH}from"../dados/conteudos.js";
import{Store}from"../js/nucleo/store.js";import*as P from"../js/nucleo/progresso.js";import{etapas,MIN}from"../js/nucleo/plano.js";import{LISTA,atualizar}from"../js/nucleo/conquistas.js";
const raiz=new URL("../",import.meta.url),ler=f=>readFileSync(new URL(f,raiz),"utf8"),igual=(a,b)=>assert.deepEqual(JSON.parse(JSON.stringify(a)),b);
execFileSync(process.execPath,["scripts/gerar.mjs"],{cwd:raiz,env:{...process.env,GITHUB_SHA:"abcdef1234567890"}});
const andar=(p="")=>readdirSync(new URL("dist/"+p,raiz),{withFileTypes:true}).flatMap(e=>e.isDirectory()?andar(p+e.name+"/"):[p+e.name]),site=andar();
const lista=s=>[...s.match(/ARQUIVOS=\[(.*?)\]/)[1].matchAll(/"\.\/([^"]+)"/g)].map(m=>m[1]);
test("JavaScript sem erro de sintaxe",()=>{for(const f of site.filter(f=>f.endsWith(".js")))execFileSync(process.execPath,["--check",new URL("dist/"+f,raiz).pathname])});
test("a publicação leva só o site, com data e commit",()=>{
 assert(!site.some(f=>/^(README|package|testes|scripts|arte|\.)|\.zip$/.test(f)));
 assert.match(ler("dist/versao.js"),/"commit":"abcdef1","data":"20/);assert.match(ler("dist/service-worker.js"),/VERSAO="abcdef1-\d{14}"/)});
test("tudo o que o app usa abre offline",()=>{
 const c=lista(ler("service-worker.js"));igual([...c].sort(),site.filter(f=>f!=="service-worker.js"&&!f.startsWith("splash-")).sort());
 for(const[,u]of ler("dist/index.html").matchAll(/(?:src|href)="([^"]+)"/g)){assert(u.startsWith("./"),u);assert(site.includes(u.split("?")[0].slice(2)),u);if(/\.(js|css)\b/.test(u))assert.match(u,/\?v=abcdef1-\d{14}$/)}});
test("imports existem e levam a versão",()=>{for(const f of site.filter(f=>f.startsWith("js/")||f.startsWith("dados/")))for(const[,u]of ler("dist/"+f).matchAll(/\b(?:from|import)\s*"([^"]+)"/g)){assert.match(u,/\.js\?v=abcdef1-\d{14}$/,f+" "+u);assert(existsSync(new URL(u.split("?")[0],new URL("dist/"+f,raiz))),f+" "+u)}});
test("identidade do app instalado não mudou",()=>{
 const m=JSON.parse(ler("manifest.json"));igual([m.id,m.start_url,m.scope,m.display,m.lang],["./","./","./","standalone","pt-BR"]);for(const i of m.icons)assert(existsSync(new URL("dist/"+i.src,raiz)));
 assert.match(ler("js/nucleo/store.js"),/APP="roteiro-ingles",V=1,KEY=APP\+":estado"/);assert.match(ler("service-worker.js"),/PREFIXO="roteiro-ingles-"/);assert.match(ler("js/app.js"),/register\("\.\/service-worker\.js",\{scope:"\.\/"/)});
test("plano de estudos intacto",()=>{
 assert.equal(createHash("sha256").update(JSON.stringify(WEEKS)).digest("hex"),"5aaacefb2d1f23c923fad006e1723391eff11378cbeab4b5fd543ce8dd783b61","o conteúdo das semanas mudou: se foi de propósito, atualize este código");
 assert.equal(WEEKS.length,12);assert.equal(TEXTS.length,12);assert.equal(TECH.length,9);assert.equal(new Set(BARREL.map(x=>x.id)).size,BARREL.length);
 for(let w=0;w<12;w++){assert.equal(WEEKS[w].v.length,6);for(const g of WEEKS[w].v)assert.equal(g[1].split(";").length,12);for(let d=0;d<7;d++){const E=etapas(w,d);assert.equal(E.length,MIN[d].length);assert.equal(E.reduce((a,e)=>a+e.m,0),15)}}});
test("backup antigo continua valendo",()=>{
 const a={app:"roteiro-ingles",v:1,savedAt:5,steps:{w1d1:{0:100,1:200}},mine:[{id:"a",t:"x",u:"javascript:alert(1)"}]},r=Store.parse(JSON.stringify(a));
 igual(r.steps,{w1d1:{0:100,1:200}});igual(r.mine,[]);igual([r.known,r.read,r.won],[{},{},null]);
 const m=Store.merge({...r,known:{w1b0:1}},{...a,steps:{w1d2:{0:300}},known:{w1b0:6}});igual(m.steps,{w1d1:{0:100,1:200},w1d2:{0:300}});igual(m.known,{w1b0:7});
 assert.throws(()=>Store.parse('{"x":1}'));assert.throws(()=>Store.parse("oi"))});
test("sequência, minutos e conquistas",()=>{
 const S=Store.blank(),dia=864e5,t=n=>P.data(P.soma(P.hoje(),-n)).getTime();
 for(let d=0;d<7;d++){S.steps[P.chave(0,d)]={};MIN[d].forEach((_,i)=>S.steps[P.chave(0,d)][i]=t(7-d))}
 let R=P.resumo(S);igual([R.sequencia,R.recorde,R.ativos,R.dias,R.semanas],[7,7,105,7,1]);igual(P.proximo(S),[1,0]);
 assert.equal(atualizar(S,R).length,0,"histórico antigo não vira festa");assert(S.won.c7&&S.won.s1&&!S.won.c14);
 S.known.w1b0=4095;S.known.w1b1=4095;S.known.w1b2=1;R=P.resumo(S);assert.equal(R.palavras,25);igual(atualizar(S,R).map(c=>c.id),["p25"]);
 S.known={};atualizar(S,P.resumo(S));assert(!S.won.p25);assert.equal(new Set(LISTA.map(c=>c.id)).size,LISTA.length)});
