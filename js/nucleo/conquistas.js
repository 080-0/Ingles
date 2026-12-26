// Conquistas ligadas ao que foi aprendido. Para criar uma, acrescente uma linha: [id, meta, nome].
export const FAMILIAS={
 constancia:{n:"Consistência",campo:"recorde",u:"dias seguidos",como:"Conclua pelo menos uma atividade por dia.",itens:[["c3",3,"Três em linha"],["c7",7,"Semana sem falhar"],["c14",14,"Ritmo próprio"],["c30",30,"Um mês de voz"],["c60",60,"Parte de você"]]},
 semanas:{n:"Semanas completas",campo:"semanas",u:"semanas",como:"Complete os 7 dias de uma semana.",itens:[["s1",1,"Primeira luz"],["s3",3,"Primeiros sons"],["s6",6,"Meia-volta"],["s9",9,"Frases inteiras"],["s12",12,"Aro completo"]]},
 palavras:{n:"Vocabulário",campo:"palavras",u:"palavras dominadas",como:"Marque \"Já sei\" na revisão de palavras.",itens:[["p25",25,"Kit básico"],["p100",100,"Primeira centena"],["p250",250,"Bagagem"],["p500",500,"Repertório"],["p864",864,"As 864"]]},
 escuta:{n:"Compreensão auditiva",campo:"escuta",u:"minutos de escuta",como:"Marque os tempos mortos em que você ouviu inglês.",itens:[["e60",60,"Ouvido aberto"],["e300",300,"Sintonia"],["e900",900,"Ouvido treinado"],["e1800",1800,"Trinta horas"]]},
 leitura:{n:"Leitura",campo:"leituras",u:"leituras",como:"Conclua a leitura da semana.",itens:[["l1",1,"Primeira página"],["l4",4,"Leitor"],["l8",8,"Fôlego"],["l12",12,"Estante cheia"]]},
 fala:{n:"Conversação",campo:"fala",u:"práticas de fala",como:"Faça shadowing, roleplay, respostas a vídeos ou gravações.",itens:[["f1",1,"Primeira fala"],["f5",5,"Sem travar"],["f15",15,"Em voz alta"],["f40",40,"Voz própria"]]}
};
export const LISTA=Object.entries(FAMILIAS).flatMap(([f,x])=>x.itens.map(([id,meta,n],i)=>({id,meta,n,f,nivel:i+1})));
export const valor=(c,R)=>R[FAMILIAS[c.f].campo];
// Compara com o que já estava guardado e devolve só as novas. Na primeira vez registra em silêncio o que o histórico já merece.
export function atualizar(S,R){const primeira=!S.won,antes=S.won||{},novas=[];S.won={};
 for(const c of LISTA)if(valor(c,R)>=c.meta){S.won[c.id]=antes[c.id]||Date.now();if(!antes[c.id]&&!primeira)novas.push(c)}return novas}
export const seguinte=(S,R)=>LISTA.filter(c=>!S.won?.[c.id]).map(c=>({c,p:valor(c,R)/c.meta})).sort((a,b)=>b.p-a.p)[0]?.c;
