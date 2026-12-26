// Conteúdo de cada tipo de atividade, usado na folha de detalhes e na sessão guiada.
import{WEEKS}from"../../dados/semanas.js";import{YT}from"../../dados/conteudos.js";
import{linkLicao,promptRole,PROMPT_TEXTO}from"../nucleo/plano.js";
import{esc,link,frases,palavras,prompt,gramatica}from"./componentes.js";import{ic}from"./icones.js";
export const licao=w=>link(linkLicao(w),`Lição ${w.voa[0]} da VOA: ${esc(w.voa[1])}`);
const abrir=(u,t,i)=>`<a class="btn sec2" href="${esc(u)}" target="_blank" rel="noopener">${ic(i)}${t}</a>`,ir=(h,t)=>`<a class="btn sec2" href="${h}">${t}</a>`;
const T={
 licao:w=>`<p>Assista sem legenda. Se der tempo, veja de novo com legenda em inglês. Busque só a ideia geral.</p>${abrir(linkLicao(w),"Abrir a lição","licao")}`,
 palavras:(w,wi,d)=>`<p>Ouça e repita as 12. ${d==0?"Coloque as 5 em destaque no Anki."+(wi?"":" Instale o app antes de começar."):"As 5 em destaque são para falar; as outras, basta reconhecer."}</p>${palavras(w.v[d])}<button class="btn sec2" data-act="anki" data-w="${wi}" data-g="${d}">${ic("copia")}Copiar as 5 para o Anki</button>`,
 cartoes:()=>"<p>Revise os cartões do dia no Anki. Diga a resposta em voz alta antes de virar.</p>",
 gramatica:w=>gramatica(w),
 shadowing:w=>`<p>Repita cada frase 5 vezes, junto com o áudio.</p>${frases(w.s)}`,
 garimpo:w=>`<p>Reveja 2 minutos da ${licao(w)}. Escolha 5 frases com só uma palavra nova e crie os cartões no Anki.</p>`,
 roleplay:w=>`<p>Cole no Claude. Prefira responder por voz.</p>${prompt(promptRole(w))}`,
 escrita:w=>`<p>Escreva ${esc(w.write)}. Depois peça a correção e reescreva sem olhar.</p>${prompt(PROMPT_TEXTO)}`,
 video:w=>`<p><b>${esc(w.sat[0])}.</b> ${esc(w.sat[2])}</p>${abrir(YT(w.sat[1]),"Buscar no YouTube","licao")}`,
 gravar:w=>`<p>Grave um áudio de 30 a 60 segundos no Gravador do iPhone, respondendo:</p>${frases([w.talk+"=Fale sem ler. Guarde o áudio para comparar daqui a um mês."])}`,
 testar:(w,wi)=>`<p>Tente lembrar a tradução antes de virar cada cartão. Leve as que errou para o Anki.</p>${ir("#revisar-"+(wi+1),"Revisar com cartões")}${ir("#vocabulario-"+(wi+1),"Abrir as 72 palavras")}`,
 abastecer:()=>`<p>Tire o que ficou chato ou difícil, reponha até 10 vídeos fáceis e já salve a lição da próxima semana.</p>${ir("#biblioteca","Abrir a biblioteca")}`
};
export const detalhe=(e,wi,d)=>T[e.tipo](WEEKS[wi],wi,d);
