function mostrarMensagem(texto, tipo) {
    const mensagem = document.querySelector("#feedback");
    mensagem.textContent = texto;
    mensagem.className = `feedback ${tipo}`;
}

function criarBotao(texto, acao, classe) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = texto;
    botao.dataset.acao = acao;
    botao.className = classe;
    return botao;
}

function criarCard(item) {
    const card = document.createElement("article");
    card.classList.add("card");
    card.dataset.id = String(item.id);
    card.dataset.categoria = item.especie;

    const titulo = document.createElement("h3");
    titulo.textContent = item.nome;

    const detalhes = document.createElement("p");
    detalhes.textContent = `${item.especie} · ${item.raca} · ${item.idade} · ${item.dataAdocao || "Ainda não adotado"}`;

    const acoes = document.createElement("div");
    acoes.className = "card-acoes";
    acoes.append(
        criarBotao(
            item.adotado ? "Desmarcar adoção" : "Marcar adotado",
            "alternar",
            "botao-secundario botao"
        ),
        criarBotao("Remover", "remover", "botao-secundario botao")
    );

    card.append(titulo, detalhes, acoes);
    card.classList.toggle("card--marcado", item.adotado);
    return card;
}

function renderizar(dados) {
    const lista = document.querySelector("#lista");
    lista.replaceChildren();
    dados.forEach((item) => lista.appendChild(criarCard(item)));
    aplicarFiltros();
}