/*
AVISO ESCRITO EM: naousado.txt
O CÓDIGO FOI DEIXADO EM COMENTÁRIO DE PROPÓSITO
SERÁ INTEGRADO POSTERIORMENTE
*/


/*function aplicarFiltros() {
    const busca = document.querySelector("#busca");
    const filtro = document.querySelector("#filtro");
    const termo = busca?.value.trim().toLocaleLowerCase("pt-BR") ?? "";
    const categoria = filtro?.value ?? "todos";
    let encontrados = 0;

    document.querySelectorAll("#lista .card").forEach((card) => {
        const titulo = card.querySelector("h3").textContent.toLocaleLowerCase("pt-BR");
        const mostrar = titulo.includes(termo)
            && (categoria === "todos" || categoria === card.dataset.categoria);
        card.classList.toggle("oculto", !mostrar);
        if (mostrar) encontrados += 1;
    });

    const contador = document.querySelector("#contar-pets");
    if (contador) {
        contador.textContent = encontrados === 1
            ? "1 pet para adoção"
            : `${encontrados} pets para adoção`;
    }
}

itens = [...ITENS_INICIAIS];
renderizar(itens);
*/