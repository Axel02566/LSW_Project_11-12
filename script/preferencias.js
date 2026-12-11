function aplicarPreferencias() {
    document.body.classList.toggle(
        "tema-escuro",
        localStorage.getItem("tema") === "escuro"
    );

    const busca = document.querySelector("#busca");
    const filtro = document.querySelector("#filtro");
    if (busca) busca.value = sessionStorage.getItem("busca") || "";

    const filtroSalvo = sessionStorage.getItem("filtro");
    if (filtro && [...filtro.options].some((opcao) => opcao.value === filtroSalvo)) {
        filtro.value = filtroSalvo;
    }

    atualizarTextoBotaoTema();
}

function atualizarTextoBotaoTema() {
    const botao = document.querySelector("#btnTema");
    if (botao) {
        botao.textContent = document.body.classList.contains("tema-escuro")
            ? "Usar tema claro"
            : "Usar tema escuro";
    }
}

function configurarTema() {
    const botao = document.querySelector("#btnTema");
    if (!botao) return;

    botao.addEventListener("click", () => {
        const temaEscuro = document.body.classList.toggle("tema-escuro");
        atualizarTextoBotaoTema();

        try {
            localStorage.setItem("tema", temaEscuro ? "escuro" : "claro");
        } catch (error) {
            mostrarMensagem("Não foi possível salvar a preferência de tema.", "erro");
        }
    });
}

function darBoasVindas() {
    const mensagem = document.querySelector("#mensagem");
    const ultimaVisita = lerCookie("ultimaVisita");
    const data = ultimaVisita ? new Date(Number(ultimaVisita)) : null;

    if (data && Number.isFinite(data.getTime())) {
        mensagem.textContent = `Bem-vindo(a) de volta! Última visita: ${data.toLocaleDateString("pt-BR")}.`;
    } else {
        mensagem.textContent = "Bem-vindo(a)! Esta é sua primeira visita.";
    }

    gravarCookie("ultimaVisita", Date.now(), 30);
}
