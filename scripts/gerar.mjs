// Gera dist/ só com os arquivos do site e grava a versão da publicação.
import {cpSync,mkdirSync,readFileSync,readdirSync,rmSync,writeFileSync} from "node:fs";
import {execSync} from "node:child_process";
const raiz=new URL("../",import.meta.url),dist=new URL("dist/",raiz);
let sha=process.env.GITHUB_SHA||"";
if(!sha)try{sha=execSync("git rev-parse HEAD",{cwd:raiz}).toString().trim()}catch{sha="local"}
const commit=sha.slice(0,7),data=new Date().toISOString(),versao=commit+"-"+data.replace(/\D/g,"").slice(0,14);
const SOLTOS=/^(index\.html|manifest\.json|service-worker\.js|versao\.js|(icon|splash)-[\w-]+\.png)$/,PASTAS=["css","dados","js"];
const andar=(p="")=>readdirSync(new URL(p||"./",dist),{withFileTypes:true}).flatMap(e=>e.isDirectory()?andar(p+e.name+"/"):[p+e.name]);
const editar=(f,fn)=>{const u=new URL(f,dist),a=readFileSync(u,"utf8"),b=fn(a);if(a!==b)writeFileSync(u,b);return a!==b};
rmSync(dist,{recursive:true,force:true});mkdirSync(dist);
for(const f of readdirSync(raiz).filter(f=>SOLTOS.test(f)))cpSync(new URL(f,raiz),new URL(f,dist));
for(const p of PASTAS)cpSync(new URL(p,raiz),new URL(p,dist),{recursive:true});
const arquivos=andar();
writeFileSync(new URL("versao.js",dist),`export const BUILD=${JSON.stringify({commit,data})};\n`);
if(!editar("service-worker.js",s=>s.replace('VERSAO="local"',`VERSAO="${versao}"`)))throw Error("Não encontrei a VERSAO em service-worker.js");
// Endereço único por versão, também nos imports: evita misturar arquivos novos com antigos do cache do navegador.
editar("index.html",s=>s.replace(/((?:src|href)="\.\/[\w\/-]+\.(?:js|css|png))"/g,`$1?v=${versao}"`));
editar("manifest.json",s=>s.replace(/(\.\/icon-[\w-]+\.png)"/g,`$1?v=${versao}"`));
for(const f of arquivos.filter(f=>f.endsWith(".js")&&f!=="service-worker.js"))editar(f,s=>s.replace(/((?:\bfrom|\bimport)\s*"(?:\.{1,2}\/)+[\w\/-]+\.js)"/g,`$1?v=${versao}"`));
console.log(`dist pronto: ${arquivos.length} arquivos, versão ${versao}`);
