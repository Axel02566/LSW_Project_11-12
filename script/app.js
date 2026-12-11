function iniciar() {
    aplicarPreferencias();
    itens = carregarItens() ?? ITENS_INICIAIS.map((item) => ({ ...item }));

    configurarTema();
    configurarBuscaEFiltro();
    configurarCadastro(document.querySelector("#product-form"));
    renderizar(itens);
    darBoasVindas();
}

iniciar();
