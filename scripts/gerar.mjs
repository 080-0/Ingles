// Gera dist/ só com os arquivos do site e grava a versão da publicação.
import {cpSync,mkdirSync,readFileSync,readdirSync,rmSync,writeFileSync} from "node:fs";
import {execSync} from "node:child_process";
const raiz=new URL("../",import.meta.url),dist=new URL("dist/",raiz);
let sha=process.env.GITHUB_SHA||"";
if(!sha)try{sha=execSync("git rev-parse HEAD",{cwd:raiz}).toString().trim()}catch{sha="local"}
const commit=sha.slice(0,7),data=new Date().toISOString(),versao=commit+"-"+data.replace(/\D/g,"").slice(0,14);
const SITE=/^(index\.html|manifest\.json|service-worker\.js|(app|versao|data|content|store)\.js|app\.css|(icon|splash)-[\w-]+\.png)$/;
rmSync(dist,{recursive:true,force:true});mkdirSync(dist);
const arquivos=readdirSync(raiz).filter(f=>SITE.test(f));
for(const f of arquivos)cpSync(new URL(f,raiz),new URL(f,dist));
const sw=readFileSync(new URL("service-worker.js",dist),"utf8"),novo=sw.replace('VERSAO="local"',`VERSAO="${versao}"`);
if(novo===sw)throw Error("Não encontrei a VERSAO em service-worker.js");
writeFileSync(new URL("service-worker.js",dist),novo);
// Endereço único por versão: evita misturar arquivos novos com antigos do cache do navegador.
const html=readFileSync(new URL("index.html",dist),"utf8");
writeFileSync(new URL("index.html",dist),html.replace(/((?:src|href)="\.\/[\w-]+\.(?:js|css|png))"/g,`$1?v=${versao}"`));
const mf=readFileSync(new URL("manifest.json",dist),"utf8");
writeFileSync(new URL("manifest.json",dist),mf.replace(/(\.\/icon-[\w-]+\.png)"/g,`$1?v=${versao}"`));
writeFileSync(new URL("versao.js",dist),`const BUILD=${JSON.stringify({commit,data})};\n`);
console.log(`dist pronto: ${arquivos.length} arquivos, versão ${versao}`);
