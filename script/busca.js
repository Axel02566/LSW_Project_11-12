function aplicarFiltros() {
    const busca = document.querySelector("#busca");
    const filtro = document.querySelector("#filtro");
    const termo = busca.value.trim().toLocaleLowerCase("pt-BR");
    const categoria = filtro.value;
    let encontrados = 0;

    document.querySelectorAll("#lista .card").forEach((card) => {
        const titulo = card.querySelector("h3").textContent.toLocaleLowerCase("pt-BR");
        const mostrar = titulo.includes(termo)
            && (categoria === "todos" || categoria === card.dataset.categoria);
        card.classList.toggle("oculto", !mostrar);
        if (mostrar) encontrados += 1;
    });

    const contador = document.querySelector("#contar-pets");
    contador.textContent = encontrados === 1
        ? "1 pet encontrado"
        : `${encontrados} pets encontrados`;
}

function configurarBuscaEFiltro() {
    const busca = document.querySelector("#busca");
    const filtro = document.querySelector("#filtro");

    busca.addEventListener("input", () => {
        aplicarFiltros();
        salvarPreferenciaSessao("busca", busca.value);
    });

    filtro.addEventListener("change", () => {
        aplicarFiltros();
        salvarPreferenciaSessao("filtro", filtro.value);
    });
}

function salvarPreferenciaSessao(chave, valor) {
    try {
        sessionStorage.setItem(chave, valor);
    } catch (error) {
        mostrarMensagem("Não foi possível salvar a busca e o filtro desta sessão.", "erro");
    }
}
