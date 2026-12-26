// O plano de estudos em forma de dados: que etapas existem em cada dia, sem nada de visual.
import{WEEKS}from"../../dados/semanas.js";import{YT}from"../../dados/conteudos.js";
export const DIAS=["Assistir e entender","Gramática e shadowing","Garimpar frases","Conversar com a IA","Escrever e corrigir","Interagir com um vídeo","Falar e revisar"];
export const MIN=[[11,4],[3,5,4,3],[3,4,8],[3,3,9],[3,3,9],[3,3,9],[5,5,5]];
export const ESTAGIOS=[{n:"Primeiros sons",s:"Apresentar-se e nomear o que está em volta"},{n:"Palavras",s:"Família, rotina e comida"},{n:"Frases",s:"Cidade, esporte e trabalho"},{n:"Conversa",s:"Gostos, planos e histórias"}];
export const linkLicao=w=>w.voa[2]||YT("VOA Let's Learn English Level 1 Lesson "+w.voa[0]+" "+w.voa[1]);
export const promptRole=w=>`Você é meu professor de inglês americano. Sou iniciante total. Simulação: ${w.role}. Faça uma pergunta curta por vez, com palavras de nível A1 e o tema "${w.g.t}". Se eu travar, dê a tradução e um exemplo. No fim, liste meus 3 erros principais em português.`;
export const PROMPT_TEXTO="Corrija meu texto em inglês. Sou iniciante. Mostre a versão corrigida, explique em português só os 2 erros mais importantes e peça para eu reescrever sem olhar.\n\nMeu texto: ";
export function etapas(wi,d){const w=WEEKS[wi],E=(tipo,t)=>({tipo,t}),voc=()=>E("palavras","Palavras: "+w.v[d][0]),cards=()=>E("cartoes","Flashcards");
 return[
  ()=>[E("licao","Lição "+w.voa[0]+": "+w.voa[1]),voc()],
  ()=>[cards(),E("gramatica","Gramática: "+w.g.t),E("shadowing","Shadowing"),voc()],
  ()=>[cards(),voc(),E("garimpo","Garimpo de frases")],
  ()=>[cards(),voc(),E("roleplay","Roleplay com IA")],
  ()=>[cards(),voc(),E("escrita","Escrita com correção")],
  ()=>[cards(),voc(),E("video","Pausar e responder")],
  ()=>[E("gravar","Gravar sua fala"),E("testar","Testar as palavras"),E("abastecer","Abastecer o barril")]
 ][d]().map((x,i)=>({...x,i,m:MIN[d][i]}))}
