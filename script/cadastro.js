function configurarCadastro(formulario) {
    formulario.addEventListener("submit", (event) => {
        event.preventDefault();

        const nome = document.querySelector("#product-name").value.trim();
        const especie = document.querySelector("#especie-pet").value.trim();
        const raca = document.querySelector("#raca-pet").value.trim();
        const idade = document.querySelector("#idade-pet").value.trim();
        const dataAdocao = document.querySelector("#adocao-pet").value;

        if (!nome || !especie || !raca || !idade) {
            mostrarMensagem("Preencha o nome, a espécie, a raça e a idade do pet.", "erro");
            return;
        }

        const novoPet = {
            id: Date.now(),
            nome,
            especie,
            raca,
            idade,
            dataAdocao,
            adotado: Boolean(dataAdocao)
        };

        itens.push(novoPet);
        const salvo = salvarItens(itens);
        renderizar(itens);
        formulario.reset();

        if (salvo) {
            mostrarMensagem(`Pet "${nome}" cadastrado com sucesso!`, "sucesso");
        }
    });
}
