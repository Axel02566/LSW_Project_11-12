formulario.addEventListener("submit", function (event) {
  event.preventDefault();


  const nome = document.getElementById("nome").value.trim();
  const categoria = document.getElementById("categoria").value.trim();
  const valor = Number(document.getElementById("valor").value);

  
  if (nome === "") {
    mostrarMensagem("Preencha o nome do item.", "erro");
    return;
  }
  if (categoria === "") {
    mostrarMensagem("Preencha a categoria.", "erro");
    return;
  }

  
  const novoItem = {
    id: Date.now(),
    nome: nome,
    categoria: categoria,
    valor: valor,
    concluido: false
  };

  itens.push(novoItem);
  salvarItens(itens);
  renderizar(itens);
  formulario.reset();

  mostrarMensagem(`Item "${nome}" cadastrado com sucesso!`, "sucesso");
});