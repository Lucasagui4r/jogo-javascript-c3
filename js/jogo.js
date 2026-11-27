const frutas = ["Banana", "Manga", "Goiaba", "Caju", "Limão", "Uva"];
const limite = 12;
const tabuleiro = document.querySelector("#tabuleiro");
const iniciar = document.querySelector("#iniciar");
const placar = document.querySelector("#placar");
const aviso = document.querySelector("#aviso");
let partida;
let espera;

function criarBaralho() {
  const cartas = [...frutas, ...frutas];
  for (let i = cartas.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cartas[i], cartas[j]] = [cartas[j], cartas[i]];
  }
  return cartas;
}

function atualizarPlacar() {
  placar.textContent = partida.pares + "/" + frutas.length + " pares · " +
    partida.jogadas + "/" + limite + " jogadas";
}

function mostrarCarta(indice, estado) {
  const botao = tabuleiro.children[indice];
  const fechada = estado === "fechada";
  const nome = partida.cartas[indice];
  botao.textContent = fechada ? String(indice + 1) : nome;
  botao.classList.toggle("aberta", !fechada);
  botao.classList.toggle("par", estado === "par");
  botao.setAttribute("aria-label", "Carta " + (indice + 1) + ": " +
    (fechada ? "fechada" : nome + (estado === "par" ? ", par encontrado" : "")));
}

function iniciarPartida() {
  clearTimeout(espera);
  partida = {
    cartas: criarBaralho(), abertas: [], encontradas: new Set(),
    pares: 0, jogadas: 0, encerrada: false
  };
  tabuleiro.replaceChildren();
  partida.cartas.forEach((_, indice) => {
    const carta = document.createElement("button");
    carta.type = "button";
    carta.className = "carta";
    carta.addEventListener("click", () => virar(indice));
    tabuleiro.append(carta);
    mostrarCarta(indice, "fechada");
  });
  iniciar.textContent = "Reiniciar partida";
  aviso.textContent = "Escolha duas cartas.";
  atualizarPlacar();
  tabuleiro.children[0].focus();
}

function encerrar(vitoria) {
  partida.encerrada = true;
  aviso.textContent = vitoria
    ? "Banca completa! Você encontrou os seis pares em " + partida.jogadas + " jogadas."
    : "Fim da feira! Você encontrou " + partida.pares + " de 6 pares. Tente outra partida.";
  iniciar.focus();
}

function virar(indice) {
  const { abertas, encontradas, cartas } = partida;
  if (partida.encerrada || abertas.length === 2 || abertas.includes(indice) || encontradas.has(indice)) return;
  abertas.push(indice);
  mostrarCarta(indice, "aberta");
  if (abertas.length === 1) {
    aviso.textContent = cartas[indice] + ". Escolha a segunda carta.";
    return;
  }

  const [a, b] = abertas;
  partida.jogadas++;
  const combinou = cartas[a] === cartas[b];
  if (combinou) {
    for (const posicao of abertas) {
      encontradas.add(posicao);
      mostrarCarta(posicao, "par");
    }
    partida.pares++;
    partida.abertas = [];
  }
  atualizarPlacar();
  if (partida.pares === frutas.length) return encerrar(true);
  if (partida.jogadas === limite) return encerrar(false);

  if (combinou) {
    aviso.textContent = "Par de " + cartas[a] + "! Escolha outras duas cartas.";
  } else {
    aviso.textContent = cartas[a] + " e " + cartas[b] + ": não formam par.";
    espera = setTimeout(() => {
      mostrarCarta(a, "fechada");
      mostrarCarta(b, "fechada");
      partida.abertas = [];
      aviso.textContent = "Escolha mais duas cartas.";
    }, 1100);
  }
}

iniciar.addEventListener("click", iniciarPartida);
