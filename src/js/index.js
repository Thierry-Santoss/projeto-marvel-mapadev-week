const listaPersonagens = document.querySelectorAll(".personagem");

listaPersonagens.forEach((personagem) => {
  personagem.addEventListener("mouseenter", () => {
    const idSelecionado = personagem.attributes.id.value;

    if (idSelecionado === "ultron") return;

    const personagemSelecionado = document.querySelector(
      ".jogador-1-selecionado"
    );

    personagemSelecionado.classList.remove("jogador-1-selecionado");

    personagem.classList.add("jogador-1-selecionado");

    const imagemJogador1 = document.getElementById("personagem-jogador-1");
    imagemJogador1.src = `./src/imagens/${idSelecionado}.png`;

    const nomeJogador1 = document.querySelector(
      ".personagem-jogador-1 .nome h2"
    );
    const nomeSelecionado = personagem.getAttribute("data-name");
    nomeJogador1.innerHTML = nomeSelecionado;
  });
});
