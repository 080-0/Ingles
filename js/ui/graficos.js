// Anéis e barras. Guardam o último valor para animar só quando ele muda.
const ultimo={};
export function circulo(id,p,x,y,r,g,cor){const de=ultimo[id]??0;p=Math.max(0,Math.min(1,p||0));
 return`<g class="anel" style="--g:${g}"><circle class="f" cx="${x}" cy="${y}" r="${r}"/><circle class="v" data-anel="${id}" data-p="${p}" cx="${x}" cy="${y}" r="${r}" pathLength="100" stroke-dasharray="100 200" style="stroke:${cor};stroke-dashoffset:${100-de*100};opacity:${de||p?1:0}" transform="rotate(-90 ${x} ${y})"/></g>`}
export const barra=(id,p,cor="")=>{const de=ultimo[id]??0;p=Math.max(0,Math.min(1,p||0));return`<div class="rail"><i data-anel="${id}" data-p="${p}" data-barra="1" style="transform:scaleX(${de});${cor?`background:${cor}`:""}"></i></div>`};
export function animar(raiz){const v=[...raiz.querySelectorAll("[data-anel]")];if(!v.length)return;void raiz.offsetWidth;requestAnimationFrame(()=>v.forEach(e=>{const p=+e.dataset.p;ultimo[e.dataset.anel]=p;if(e.dataset.barra)e.style.transform=`scaleX(${p})`;else{e.style.strokeDashoffset=100-p*100;e.style.opacity=p?1:0}}))}
