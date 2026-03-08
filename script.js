const inicio = new Date("2022-06-12");

function atualizar() {
  const hoje = new Date();

  const diff = hoje - inicio;

  const dias = Math.floor(diff / (1000 * 60 * 60 * 24));

  document.getElementById("contador").innerHTML =
    "Estamos juntos há " + dias + " dias ❤️";
}

atualizar();

function criarCoracao() {
  const coracao = document.createElement("div");

  coracao.innerHTML = "❤️";

  coracao.classList.add("coracao");

  coracao.style.left = Math.random() * window.innerWidth + "px";

  coracao.style.animationDuration = Math.random() * 3 + 2 + "s";

  document.body.appendChild(coracao);

  setTimeout(() => {
    coracao.remove();
  }, 5000);
}

setInterval(criarCoracao, 300);
