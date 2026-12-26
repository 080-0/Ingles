// Peças reutilizáveis. Recebem dados e devolvem HTML.
import{ic,tocar}from"./icones.js";
export const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const plural=(n,a,b)=>n===1?a:b;
export const ext=u=>u[0]==="#"?"":'target="_blank" rel="noopener"';
export const link=(u,t)=>`<a href="${esc(u)}" ${ext(u)}>${t}</a>`;
export const topo=(t,sub="",dir="")=>`<header class="topo"><div><h1>${t}</h1>${sub?`<p class="s p" style="margin-top:4px">${sub}</p>`:""}</div>${dir}</header>`;
export const volta=(h,t)=>`<a class="volta" href="${h}" data-act="voltar">${ic("volta")}${t}</a>`;
export const secao=(t,dir="")=>`<div class="sec"><h2>${t}</h2>${dir}</div>`;
export const linha=({h,t,s="",i="",m="",cor=""})=>`<a class="linha" href="${esc(h)}" ${ext(h)}>${i?`<span class="selo" ${cor?`style="${cor}"`:""}>${ic(i)}</span>`:""}<span class="c"><h3>${t}</h3>${s?`<small>${s}</small>`:""}</span>${m?`<span class="m">${m}</span>`:""}<i class="seta"></i></a>`;
export const lista=x=>`<div class="lista">${x.join("")}</div>`;
export const segmentos=(itens,atual,act)=>`<div class="seg">${itens.map(([v,t,h])=>h?`<a href="${h}" ${v==atual?'aria-current="page"':""}>${t}</a>`:`<button data-act="${act}" data-v="${v}" aria-pressed="${v==atual}">${t}</button>`).join("")}</div>`;
export const marca=(on,act,dados,rotulo,agora)=>`<button class="marca ${agora?"agora":""}" role="checkbox" aria-checked="${!!on}" aria-label="${esc(rotulo)}" data-act="${act}" ${dados}><i>${ic("feito")}</i></button>`;
export const frases=a=>`<ul class="frases">${a.map(s=>{const[e,p]=s.split("=");return`<li><button class="ouvir" data-say="${esc(e)}" aria-label="Ouvir: ${esc(e)}">${tocar}</button><span><b lang="en">${esc(e)}</b>${p?`<small>${esc(p)}</small>`:""}</span></li>`}).join("")}</ul>`;
export const palavras=g=>`<div>${g[1].split(";").map((x,j)=>{const[e,p]=x.split("=");return`<button class="pal ${j<5?"top":""}" data-say="${esc(e)}"><b lang="en">${esc(e)}</b><span>${esc(p)}</span></button>`}).join("")}</div>`;
export const prompt=t=>`<div class="prompt">${esc(t)}</div><button class="btn sec2" data-act="copiarAcima">${ic("copia")}Copiar prompt</button>`;
export const gramatica=w=>`<p>${esc(w.g.x)}</p>${frases(w.g.e)}<p class="nota">Erro comum: <s>${esc(w.g.no)}</s><br>Certo: <b lang="en">${esc(w.g.ok)}</b></p>`;
export const opcoes=(o,atual)=>Object.entries(o).map(([v,t])=>`<option value="${esc(v)}" ${v==atual?"selected":""}>${t}</option>`).join("");
