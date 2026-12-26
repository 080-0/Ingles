# Roteiro de inglês

Aplicativo (PWA) de estudos: 12 semanas, 15 minutos ativos por dia. Sem servidor e sem instalação de pacotes.

## Publicar pelo iPhone

1. No app Arquivos, toque no ZIP para descompactar. Vai surgir a pasta `ingles`.
2. No Safari, entre em github.com e crie um repositório público chamado `ingles`, com a opção de adicionar um README ligada.
3. No repositório, toque em Add file (ou no botão +) e em Upload files. Se a opção não aparecer, toque em "aA" na barra do Safari e peça o site para computador.
4. Toque em "choose your files", abra a pasta `ingles`, selecione todos os arquivos e toque em Abrir. Espere a lista terminar e toque em Commit changes.
5. Vá em Settings > Pages. Em Source, escolha "Deploy from a branch". Em Branch, escolha `main` e `/ (root)`. Toque em Save.
6. Espere alguns minutos e abra `https://SEU-USUARIO.github.io/ingles/`.

## Instalar na Tela de Início

1. Abra o endereço no Safari, com internet.
2. Toque em Compartilhar e em Adicionar à Tela de Início. Se aparecer "Abrir como app da web", deixe ligado. Toque em Adicionar.
3. Abra pelo ícone uma vez com internet. Em Progresso > Ajustes, "Uso sem internet" deve mostrar "Pronto".

## Atualizar sem perder dados

1. Exporte um backup em Progresso > Ajustes.
2. Envie os arquivos novos por cima dos antigos, no mesmo repositório.
3. Se você alterar algo por conta própria, troque também a `VERSAO` em `service-worker.js`. Sem isso, o iPhone continua com a versão antiga.

Não mude o nome do repositório nem apague o ícone do iPhone sem antes exportar um backup.

## Arquivos

Todos ficam na mesma pasta, porque o envio pelo iPhone não aceita pastas.

| Arquivo | Função |
| --- | --- |
| `index.html`, `app.css`, `app.js` | Telas, visual e funcionamento |
| `data.js` | As 12 semanas do roteiro |
| `content.js` | Barril, técnicas, leituras e tempos mortos |
| `store.js` | Dados salvos, backup e importação |
| `manifest.json`, `service-worker.js` | Instalação e uso sem internet |
| `icon-*.png`, `splash-*.png` | Ícones e telas de abertura |
