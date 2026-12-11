const campoBusca = document.getElementById("busca");
const filtroCategoria = document.getElementById("filtro-categoria");
const contador = document.getElementById("contador");

function aplicarFiltros() {
  const termo = campoBusca.value.trim().toLowerCase();
  const categoria = filtroCategoria.value;
  const cards = document.querySelectorAll(".card");
  let encontrados = 0;

  cards.forEach(function (card) {
    const titulo = card.querySelector(".titulo").textContent.toLowerCase();

    const bateTitulo = titulo.includes(termo);
    const bateCategoria =
      categoria === "todos" || categoria === card.dataset.categoria;

    const mostrar = bateTitulo && bateCategoria;

    card.classList.toggle("oculto", !mostrar); 

    if (mostrar) {
      encontrados++;
    }
  });

  contador.textContent =
    encontrados === 1
      ? "1 livro encontrado"
      : `${encontrados} livros encontrados`;
}

campoBusca.addEventListener("input", aplicarFiltros);
filtroCategoria.addEventListener("change", aplicarFiltros);