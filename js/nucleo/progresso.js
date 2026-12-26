// Regras de progresso. Funções puras: recebem o estado salvo e devolvem números, sem tocar na tela.
import{MIN,DIAS,etapas}from"./plano.js";
export const SEMANAS=12,TOTAL_DIAS=84,TOTAL_PALAVRAS=864;
export const chave=(w,d)=>`w${w+1}d${d+1}`,partes=k=>k.match(/\d+/g).map(x=>x-1);
const z=n=>String(n).padStart(2,"0");
export const diaDe=t=>{const d=new Date(t);return d.getFullYear()+"-"+z(d.getMonth()+1)+"-"+z(d.getDate())},hoje=()=>diaDe(Date.now());
export const data=k=>{const[a,b,c]=k.split("-");return new Date(+a,b-1,+c,12)},soma=(k,n)=>{const d=data(k);d.setDate(d.getDate()+n);return diaDe(d)},segunda=k=>soma(k,-((data(k).getDay()+6)%7));
export const feitas=(S,w,d)=>MIN[d].filter((_,i)=>S.steps[chave(w,d)]?.[i]).length;
export const completo=(S,w,d)=>feitas(S,w,d)===MIN[d].length;
export const diasDaSemana=(S,w)=>DIAS.filter((_,d)=>completo(S,w,d)).length;
export const minutosFeitos=(S,w,d)=>MIN[d].reduce((a,m,i)=>a+(S.steps[chave(w,d)]?.[i]?m:0),0);
export const falta=(S,w,d)=>MIN[d].findIndex((_,i)=>!S.steps[chave(w,d)]?.[i]);
const semanas=[...Array(SEMANAS).keys()];
export const totalDias=S=>semanas.reduce((a,w)=>a+diasDaSemana(S,w),0);
export const semanasCheias=S=>semanas.filter(w=>diasDaSemana(S,w)===7);
export const proximo=S=>{for(const w of semanas)for(let d=0;d<7;d++)if(!completo(S,w,d))return[w,d];return null};
export const semanaAtual=S=>(proximo(S)||[SEMANAS-1])[0];
export function feitoHoje(S){let r=null,m=0;for(const k in S.steps){const[w,d]=partes(k),t=Math.max(...Object.values(S.steps[k]));if(completo(S,w,d)&&diaDe(t)===hoje()&&t>m){m=t;r=[w,d]}}return r}
export function diario(S){const o={},g=k=>o[k]||(o[k]={a:0,l:0,itens:[]});
 for(const k in S.steps){const[w,d]=partes(k),E=etapas(w,d);for(const i in S.steps[k]){if(!E[i])continue;const t=S.steps[k][i],x=g(diaDe(t));x.a+=E[i].m;x.itens.push({t,n:E[i].t,s:`Semana ${w+1}, dia ${d+1}`,m:E[i].m})}}
 for(const e of S.extra){const x=g(diaDe(e.t));x.a+=e.m;x.itens.push({t:e.t,n:e.n,s:"Prática extra",m:e.m})}
 for(const k in S.listen)for(const i in S.listen[k]){const e=S.listen[k][i],x=g(k);x.l+=e.m;x.itens.push({t:0,n:e.n,s:"Tempo morto",m:e.m})}return o}
export function sequencia(L){let k=hoje(),atual=0,recorde=0,r=0,antes="";if(!L[k]?.a)k=soma(k,-1);while(L[k]?.a){atual++;k=soma(k,-1)}
 for(const x of Object.keys(L).filter(x=>L[x].a).sort()){r=antes&&soma(antes,1)===x?r+1:1;recorde=Math.max(recorde,r);antes=x}return{atual,recorde}}
const bits=n=>{let c=0;for(;n;n&=n-1)c++;return c};
export const sabidas=(S,w,b)=>b===undefined?[0,1,2,3,4,5].reduce((a,b)=>a+bits(S.known[`w${w+1}b${b}`]||0),0):bits(S.known[`w${w+1}b${b}`]||0);
const FALA=["Shadowing","Chorusing","Roleplay com IA","Pausar e responder"];
// Resumo usado pelas telas e pelas conquistas.
export function resumo(S){const L=diario(S),q=sequencia(L),dias=Object.values(L);let fala=0,etapasFeitas=0;
 for(const k in S.steps){const[w,d]=partes(k),E=etapas(w,d);for(const i in S.steps[k])if(E[i]){etapasFeitas++;if(["shadowing","roleplay","video","gravar"].includes(E[i].tipo))fala++}}
 fala+=S.extra.filter(e=>FALA.includes(e.n)).length;
 return{L,sequencia:q.atual,recorde:q.recorde,ativos:dias.reduce((a,x)=>a+x.a,0),escuta:dias.reduce((a,x)=>a+x.l,0),etapas:etapasFeitas,fala,dias:totalDias(S),semanas:semanasCheias(S).length,palavras:semanas.reduce((a,w)=>a+sabidas(S,w),0),leituras:Object.keys(S.read).length}}
