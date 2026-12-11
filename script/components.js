function mostrarMensagem(texto, tipo) {
    const mensagem = document.querySelector("#feedback");
    mensagem.textContent = texto;
    mensagem.className = tipo ? `feedback ${tipo}` : "feedback";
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
    const statusAdocao = item.adotado
        ? `Adotado${item.dataAdocao ? ` em ${item.dataAdocao}` : ""}`
        : "Disponível para adoção";
    detalhes.textContent = `${item.especie} · ${item.raca} · ${item.idade} · ${statusAdocao}`;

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

document.querySelector("#lista").addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;

    const botao = event.target.closest("button");
    const card = botao?.closest(".card");
    if (!botao || !card) return;

    const id = Number(card.dataset.id);
    if (!Number.isFinite(id)) return;

    if (botao.dataset.acao === "remover") {
        itens = itens.filter((item) => item.id !== id);
    } else if (botao.dataset.acao === "alternar") {
        const item = itens.find((pet) => pet.id === id);
        if (!item) return;

        item.adotado = !item.adotado;
        if (item.adotado) {
            const hoje = new Date();
            const ano = hoje.getFullYear();
            const mes = String(hoje.getMonth() + 1).padStart(2, "0");
            const dia = String(hoje.getDate()).padStart(2, "0");
            item.dataAdocao = `${ano}-${mes}-${dia}`;
        } else {
            item.dataAdocao = "";
        }
    } else {
        return;
    }

    salvarItens(itens);
    renderizar(itens);
});