# Feira de pares

Jogo da memória da C3 de Desenvolvimento Web I da FAESA. A banca tem 12 cartas: são seis pares de frutas para encontrar em até 12 jogadas.

[Jogar Feira de pares no navegador](https://lucasagui4r.github.io/jogo-javascript-c3/)

## Como jogar

1. Selecione **Começar partida** para embaralhar as cartas.
2. Vire duas cartas diferentes. Se as frutas forem iguais, o par fica aberto. Se forem diferentes, elas voltam a ficar escondidas.
3. Acompanhe o placar: cada dupla que você vira conta como uma jogada. Encontrar o sexto par na 12ª jogada ainda vale vitória.

Use o mouse, toque na tela ou navegue com **Tab** e selecione com **Enter**. O botão **Reiniciar partida** embaralha as cartas e zera o placar sem recarregar a página.

## Como executar localmente

Baixe e extraia o repositório e abra `index.html` no navegador. Não é necessário instalar dependências. O layout fica em `css/estilo.css` e a lógica da partida em `js/jogo.js`.

## Uso de inteligência artificial

A IA foi utilizada para auxiliar na organização do README, escolha de cores, tamanhos no css. No reinício, foi usado replaceChildren() para limpar as cartas antes de montar um novo tabuleiro. Preferi esse método a textContent = "" porque ele expressa diretamente a remoção dos elementos HTML; ambos funcionariam, e não fiz uma comparação de desempenho.
Obs.: foi a IA que me apresentou essa chamada quando enviei o código pra ela limpar e ver se tem erro de sintaxe ou ortográfico 
