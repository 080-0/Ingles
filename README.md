# Roteiro de inglês

Aplicativo (PWA) de estudos: 12 semanas, 15 minutos ativos por dia. Sem servidor e sem instalação de pacotes.

Endereço: https://080-0.github.io/Ingles/

## Como publicar uma mudança

1. A mudança entra por um pull request.
2. Ao fazer o merge na `main`, o GitHub testa, gera e publica (`.github/workflows/deploy.yml`).
3. O app instalado baixa a versão nova sozinho ao ser aberto com internet.

Se um teste falhar, nada é publicado e a versão anterior continua no ar. Em Settings > Pages, a opção Source precisa estar em "GitHub Actions".

## Instalar na Tela de Início

1. Abra o endereço no Safari, com internet.
2. Toque em Compartilhar e em Adicionar à Tela de Início. Se aparecer "Abrir como app da web", deixe ligado. Toque em Adicionar.
3. Abra pelo ícone uma vez com internet. Em Progresso > Ajustes, "Uso sem internet" deve mostrar "Pronto".

## Dados

O progresso fica só no aparelho, no IndexedDB `roteiro-ingles`. Não mude o nome do repositório, desse banco nem do `service-worker.js`, e não apague o ícone do iPhone sem antes exportar um backup.

## Testar no computador

Precisa apenas do Node 22 ou mais novo, sem instalar pacotes.

```
node --test testes/*.test.mjs
node scripts/gerar.mjs
```

O site pronto sai na pasta `dist`.

## Arquivos

| Pasta ou arquivo | Função |
| --- | --- |
| `css/tokens.css` | Design system: cores, letra, espaços, cantos e tempos de animação |
| `css/` (os demais) | Base, componentes, telas e movimento |
| `dados/` | As 12 semanas, a biblioteca, as técnicas e as leituras |
| `js/nucleo/` | Regras sem visual: dados salvos, plano, progresso e conquistas |
| `js/ui/` | Peças visuais: ícones, Echo, anéis, medalhas e componentes |
| `js/telas/` | Uma tela ou grupo de telas por arquivo |
| `js/textos.js` | Saudações, comemorações e estágios de Echo |
| `js/app.js` | Rotas, ações dos botões e atualização |
| `service-worker.js` | Uso sem internet. Arquivo novo no site precisa entrar na lista `ARQUIVOS`; o teste avisa se faltar |
| `scripts/gerar.mjs`, `versao.js` | Publicação e código da versão |
| `arte/icone.svg` | Desenho original do ícone |

Para criar uma conquista, acrescente uma linha em `js/nucleo/conquistas.js`.
