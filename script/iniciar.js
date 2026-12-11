function iniciar() {
    aplicarPreferencias();

    itens = carregarItens() || ITENS_INICIAIS;

    renderizar(itens);

    darBoasVindas();
}

iniciar();