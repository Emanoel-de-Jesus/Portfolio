const botaoMenu = document.querySelector("#botao-menu");
const linksMenu = document.querySelector("#links-menu");
const anoAtual = document.querySelector("#ano-atual");
const barraProgresso = document.querySelector("#barra-progresso");

anoAtual.textContent = new Date().getFullYear();

botaoMenu.addEventListener("click", () => {
  const menuAberto = botaoMenu.getAttribute("aria-expanded") === "true";
  botaoMenu.setAttribute("aria-expanded", String(!menuAberto));
  botaoMenu.setAttribute("aria-label", menuAberto ? "Abrir menu" : "Fechar menu");
  linksMenu.classList.toggle("aberto", !menuAberto);
});

linksMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    botaoMenu.setAttribute("aria-expanded", "false");
    botaoMenu.setAttribute("aria-label", "Abrir menu");
    linksMenu.classList.remove("aberto");
  });
});

const elementosRevelar = document.querySelectorAll(".revelar");
const prefereMovimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !prefereMovimentoReduzido) {
  const observador = new IntersectionObserver((entradas, observadorAtual) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        const atraso = Number(entrada.target.dataset.atraso || 0);
        setTimeout(() => entrada.target.classList.add("visivel"), atraso);
        observadorAtual.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12 });

  elementosRevelar.forEach((elemento) => observador.observe(elemento));
} else {
  elementosRevelar.forEach((elemento) => elemento.classList.add("visivel"));
}

function atualizarProgresso() {
  const alturaRolavel = document.documentElement.scrollHeight - window.innerHeight;
  const progresso = alturaRolavel > 0 ? (window.scrollY / alturaRolavel) * 100 : 0;
  barraProgresso.style.width = `${progresso}%`;
}

window.addEventListener("scroll", atualizarProgresso, { passive: true });
atualizarProgresso();

// ---------- entrada dos cards um depois do outro ----------
document.querySelectorAll(".tecnologias-grade, .projetos-grade, .linha-tempo").forEach((grupo) => {
  grupo.querySelectorAll(".revelar").forEach((item, posicao) => {
    item.dataset.atraso = posicao * 110;
  });
});

// ---------- cabeçalho, voltar ao topo e menu da seção ativa ----------
const cabecalho = document.querySelector(".cabecalho");
const botaoTopo = document.querySelector("#voltar-topo");

function aoRolar() {
  cabecalho.classList.toggle("rolou", window.scrollY > 20);
  botaoTopo.classList.toggle("mostrar", window.scrollY > 600);
}
window.addEventListener("scroll", aoRolar, { passive: true });
aoRolar();

const secoes = document.querySelectorAll("main section[id]");
const linksDoMenu = document.querySelectorAll(".links-menu > a[href^='#']");

if ("IntersectionObserver" in window) {
  const observadorMenu = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      linksDoMenu.forEach((link) => {
        link.classList.toggle("ativo", link.getAttribute("href") === `#${entrada.target.id}`);
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  secoes.forEach((secao) => observadorMenu.observe(secao));
}

// ---------- parallax no hero e luz nos cards (só com mouse) ----------
const temMouse = window.matchMedia("(hover: hover)").matches;
const hero = document.querySelector(".hero");

if (temMouse && !prefereMovimentoReduzido) {
  hero.addEventListener("mousemove", (evento) => {
    const caixa = hero.getBoundingClientRect();
    const x = (evento.clientX - caixa.left) / caixa.width - 0.5;
    const y = (evento.clientY - caixa.top) / caixa.height - 0.5;
    hero.style.setProperty("--px", x.toFixed(3));
    hero.style.setProperty("--py", y.toFixed(3));
  });

  hero.addEventListener("mouseleave", () => {
    hero.style.setProperty("--px", 0);
    hero.style.setProperty("--py", 0);
  });
}

if (temMouse) {
  document.querySelectorAll(".tecnologia-card, .projeto-card, .destaque-card").forEach((cartao) => {
    cartao.addEventListener("mousemove", (evento) => {
      const caixa = cartao.getBoundingClientRect();
      cartao.style.setProperty("--mx", `${evento.clientX - caixa.left}px`);
      cartao.style.setProperty("--my", `${evento.clientY - caixa.top}px`);
    });
  });
}

// ---------- palavra que se escreve sozinha no cartão de código ----------
const palavraDigitada = document.querySelector("#palavra-digitada");
const palavras = ["construir", "aprender", "criar", "evoluir", "compartilhar"];
let indicePalavra = 0;
let quantasLetras = palavras[0].length;
let apagando = true;

function digitar() {
  const palavra = palavras[indicePalavra];
  quantasLetras += apagando ? -1 : 1;
  palavraDigitada.textContent = palavra.slice(0, quantasLetras);

  let espera = apagando ? 50 : 110;

  if (!apagando && quantasLetras === palavra.length) {
    apagando = true;
    espera = 1800;
  } else if (apagando && quantasLetras === 0) {
    apagando = false;
    indicePalavra = (indicePalavra + 1) % palavras.length;
    espera = 300;
  }

  setTimeout(digitar, espera);
}

if (palavraDigitada && !prefereMovimentoReduzido) {
  setTimeout(digitar, 2200);
}

// ---------- copiar e-mail ----------
const botaoCopiar = document.querySelector("#botao-copiar");
const meuEmail = "Emanoeljesus610@gmail.com";

botaoCopiar.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(meuEmail);
    botaoCopiar.textContent = "E-mail copiado!";
    botaoCopiar.classList.add("copiado");
  } catch (erro) {
    botaoCopiar.textContent = "Copie manualmente: " + meuEmail;
  }

  setTimeout(() => {
    botaoCopiar.textContent = "Copiar e-mail";
    botaoCopiar.classList.remove("copiado");
  }, 2200);
});
