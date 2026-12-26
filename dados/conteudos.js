// Conteúdos do barril, técnicas, leituras e tempos mortos. As 12 semanas ficam em semanas.js.
import{V}from"./semanas.js";
export const YT=q=>"https://www.youtube.com/results?search_query="+encodeURIComponent(q);
export const CH={easy:"https://www.youtube.com/@EnglishAcquired/featured",easy2:"https://www.youtube.com/@englishfromthegroundup/featured"};
const VOA=[[1,"Welcome!","1-welcome-/5781394"],[2,"Hello, I'm Anna!","2-hello-i-m-anna-/5781390"],[3,"I'm Here!","3-i-m-here-/5781387"],[4,"What Is It?","4-what-is-it-/5781382"],[5,"Where Are You?","5-where-are-you-/5781380"],[6,"Where Is the Gym?","6-where-is-the-gym-/5781378"],[7,"What Are You Doing?","7-what-are-you-doing-/5781372"],[8,"Are You Busy?","8-are-you-busy-/5781370"],[9,"Is It Cold?","9-is-it-cold-/5781346"],[10,"Come Over to My Place","10-come-over-to-my-place/5781340"],[11,"This Is My Neighborhood","11-this-is-my-neighborhood/5781342"],[21,"Can You Come to the Party?","21-can-you-come-to-the-party-/5789593"]];
// Leituras próprias, disponíveis sem internet. Uma por semana, com a gramática da semana.
export const TEXTS=[
["Before the race","Hi! I'm Leo. I'm a runner. I'm nervous today, but I'm happy too. You're a runner? Great! Are you ready? Good. Nice to meet you, my new friend. See you later!","Quem está nervoso e feliz ao mesmo tempo?"],
["Two coworkers","This is Ana. She's from Brazil. She's an engineer. This is Tom. He's from Canada. He isn't an engineer. He's a cook. They're neighbors, and they're good friends.","Tom é engenheiro?"],
["My small room","This is my bedroom. It's small, but it's clean. That is my desk. These are my books, and those are my shoes. My backpack is black. What's this? Oh, it's an old phone. It's broken.","O que está quebrado?"],
["My sister Julia","I have one sister. Her name is Julia. She's tall and she has curly hair. She has two kids and a dog. The dog's name is Max. Julia is very funny, and her kids are quiet.","Quem tem cabelo cacheado?"],
["A normal Monday","I wake up at six o'clock. First, I drink coffee. Then I take a shower and go to work. I usually have lunch at noon. I don't watch TV at night. I study English for fifteen minutes and go to bed at ten.","O que ele faz à noite?"],
["At the coffee shop","Good morning! What would you like? I'd like a coffee and a cheese sandwich, please. For here or to go? To go, please. Do you have any orange juice? Sorry, we don't have any juice today. That's OK. How much is it? It's nine dollars.","O que está em falta hoje?"],
["Where is the hotel?","Excuse me, is there a hotel near here? Yes, there is. Go straight and turn left at the corner. The hotel is next to the bank. There is a park in front of it. Is it far? No, it isn't. You can walk.","O hotel fica ao lado de quê?"],
["Race day","It's Sunday morning. Many people are running in the park. Carla is running fast. Her coach is waiting at the finish line. Her brother isn't running today. He's taking pictures. Look! Carla is winning!","O que o irmão está fazendo?"],
["A busy warehouse","I work in a warehouse. I can use the scanner, and I can drive a forklift. My team can load a truck in one hour. Today we have a problem: a box is missing. Can you help me? Check the last aisle, please.","Qual é o problema de hoje?"],
["My first program","I'm learning Python. I like it because it's useful. My first program is small. It has a list of names, and it prints each name. I think Python is easy, but errors are not fun! After class, I like watching a sitcom.","Por que ele gosta de Python?"],
["Weekend plans","Are you free on Saturday? I'm going to run in the morning. After that, I'm going to have a barbecue at home. It's going to be sunny. Do you want to come? Sounds good! What time? At noon. See you there!","O que vai acontecer depois da corrida?"],
["Yesterday","Yesterday was a good day. I woke up early and ran five kilometers. Then I went to work and had a long meeting. At night, I watched an episode of my favorite show. I didn't use subtitles, and I understood the story!","O que ele não usou à noite?"]
];
export const TECH=[
{id:"shadowing",n:"Shadowing",m:4,s:"Falar logo atrás do áudio",st:["Ouça a frase uma vez, sem falar.","Toque de novo e fale logo atrás da voz, quase ao mesmo tempo.","Imite ritmo e entonação, não só as palavras.","Repita 5 vezes e passe para a próxima."],e:"Usar um texto que você ainda não entende.",ph:1},
{id:"chorusing",n:"Chorusing",m:3,s:"Repetir em coro, junto com a voz",st:["Escolha uma única frase curta.","Toque o áudio e fale exatamente junto.","Repita 10 vezes seguidas, sem parar para pensar.","Grave a última repetição no Gravador do iPhone e compare."],e:"Trocar de frase antes de ela sair natural.",ph:1},
{id:"mining",n:"Sentence mining",m:8,s:"Garimpar frases para os flashcards",st:["Assista a 2 minutos de um vídeo que você já entende.","Pare quando ouvir uma frase com só uma palavra nova.","Anote a frase inteira, nunca a palavra solta.","Crie no máximo 5 cartões: frase na frente, sentido no verso."],e:"Colecionar palavras sem contexto.",p:"Destas frases em inglês, escolha 5 úteis para conversar, com no máximo uma palavra nova cada. Monte uma tabela com frase, tradução e um exemplo sobre corrida ou trabalho em almoxarifado.\n\nFrases: "},
{id:"flashcards",n:"Flashcards",m:3,s:"Rever no dia certo, em poucos minutos",st:["Abra o Anki e revise só os cartões do dia.","Diga a resposta em voz alta antes de virar.","Marque com honestidade: se travou, é erro.","Pare em 5 cartões novos por dia."],e:"Deixar cartões acumularem criando novos demais."},
{id:"pausar",n:"Pausar e responder",m:9,s:"Conversar com um vídeo já visto",st:["Escolha uma cena curta que você já viu.","Pause depois de cada fala.","Responda ao personagem, faça uma pergunta ou dê sua opinião.","Travou? Anote em português na nota Lacunas e pesquise depois."],e:"Pausar na primeira vez que assiste."},
{id:"roleplay",n:"Roleplay com IA",m:9,s:"Simular uma situação real",st:["Copie o prompt da semana e cole no Claude.","Responda por voz, com frases curtas.","Peça a tradução só quando travar.","No fim, repita em voz alta as frases corrigidas."],e:"Escrever em português e pedir para traduzir tudo.",role:1},
{id:"escrita",n:"Escrita com correção",m:9,s:"Escrever, corrigir e reescrever",st:["Escreva de 3 a 6 frases sobre o tema da semana.","Peça a correção com o prompt abaixo.","Leia só os 2 erros principais.","Reescreva tudo sem olhar a correção."],e:"Só ler a correção e seguir em frente.",write:1},
{id:"leitura",n:"Leitura ativa",m:5,s:"Ouvir, ler e ler em voz alta",st:["Ouça o texto da semana sem ler.","Ouça de novo acompanhando com os olhos.","Leia em voz alta, frase por frase.","Responda à pergunta final com suas palavras."],e:"Traduzir palavra por palavra.",text:1},
{id:"lacunas",n:"Caça às lacunas",m:3,s:"Descobrir como dizer o que faltou",st:["Durante o dia, anote em português o que não soube dizer.","Escolha uma frase da lista.","Pergunte à IA a forma natural com o prompt abaixo.","Use a resposta em voz alta 3 vezes."],e:"Pesquisar dez frases e não usar nenhuma.",p:"Eu queria dizer em inglês: \"[frase em português]\". Dê a forma mais natural nos Estados Unidos, uma versão mais simples e uma pergunta para eu praticar a resposta."}
];
// k: tipo de recomendação do momento
export const MOMENTS=[{id:"ida",n:"Trajeto de ida",h:"07:00",m:15,k:"licao"},{id:"casa",n:"Banho e louça",h:"12:30",m:10,k:"facil"},{id:"volta",n:"Trajeto de volta",h:"17:30",m:15,k:"facil2"},{id:"noite",n:"Antes de dormir",h:"21:30",m:5,k:"texto"}];
export const KINDS={licao:"Reouvir a lição da semana",facil:"Vídeo fácil: English Acquired",facil2:"Vídeo fácil: English from the Ground Up",texto:"Leitura da semana com áudio",mundo:"Meu mundo: esporte, séries, IA"};
export const CATS=["Curso","Input fácil","Corrida e Hyrox","Futebol","Sitcoms","Python","IA e dados","Dia a dia"];
export const TYPES={video:"Vídeo",podcast:"Podcast",serie:"Série",texto:"Texto"};
const B=(id,t,ty,lv,cat,dur,u,w)=>({id,t,ty,lv,cat,dur,u,w});
export const BARREL=[
...VOA.map(v=>B("voa"+v[0],"VOA, lição "+v[0]+": "+v[1],"video",v[0]>12?"A2":"A1","Curso",10,V+v[2]+".html","Curso em inglês americano")),
B("ea","English Acquired","video","A1","Input fácil",10,CH.easy,"Canal para iniciantes"),
B("eg","English from the Ground Up","video","A1","Input fácil",10,CH.easy2,"Canal para iniciantes"),
B("lt","Listening Time","podcast","B1","Dia a dia",20,"https://podcasts.apple.com/podcast/id1556878879","Americano que fala mais devagar, com transcrição"),
B("vp","VOA Learning English Podcast","podcast","A2","Dia a dia",20,"https://podcasts.apple.com/podcast/id109522474","Vocabulário limitado e ritmo lento"),
B("fr","Friends: cenas já vistas","serie","A2","Sitcoms",5,YT("Friends best scenes"),"Busca. A mais fácil das três"),
B("mf","Modern Family: cenas já vistas","serie","B1","Sitcoms",5,YT("Modern Family best scenes"),"Busca. Fala mais rápida"),
B("of","The Office: cenas já vistas","serie","B2","Sitcoms",5,YT("The Office US funny scenes"),"Busca. Muita ironia: deixe por último"),
B("hx","Hyrox: melhores momentos","video","A1","Corrida e Hyrox",10,YT("HYROX race highlights"),"Busca. Narre o que vê, sem som"),
B("rn","Corrida para iniciantes","video","A2","Corrida e Hyrox",10,YT("running tips for beginners"),"Busca. Vocabulário de treino"),
B("fb","Futebol: melhores momentos","video","A1","Futebol",10,YT("soccer highlights English commentary"),"Busca. Narração em inglês"),
B("fi","Futebol: entrevistas curtas","video","A2","Futebol",5,YT("soccer player interview easy English"),"Busca. Responda às perguntas"),
B("py","Python para iniciantes","video","A2","Python",15,YT("Python for beginners print variables"),"Busca. Reconheça os comandos"),
B("sq","StatQuest: dados e IA","video","B1","IA e dados",15,YT("StatQuest machine learning basics"),"Busca. Explicação pausada e visual"),
B("ai","IA explicada de forma simples","video","B1","IA e dados",10,YT("artificial intelligence explained simply"),"Busca"),
B("mr","Rotina matinal em inglês lento","video","A1","Dia a dia",10,YT("my morning routine slow English"),"Busca. Combina com a semana 5"),
...TEXTS.map((t,i)=>B("tx"+(i+1),t[0],"texto","A1",[8].includes(i+1)?"Corrida e Hyrox":i==9?"Python":"Dia a dia",3,"#texto-"+(i+1),"Leitura da semana "+(i+1)+", com áudio. Funciona sem internet"))
];
