function salvarItens(itensParaSalvar) {
    try {
        localStorage.setItem("itens", JSON.stringify(itensParaSalvar));
        return true;
    } catch (error) {
        mostrarMensagem("Não foi possível salvar os pets neste navegador.", "erro");
        return false;
    }
}

function carregarItens() {
    try {
        const texto = localStorage.getItem("itens");
        if (!texto) return null;

        const dados = JSON.parse(texto);
        if (!Array.isArray(dados)) {
            throw new TypeError("Os dados armazenados não formam uma lista.");
        }
        return dados;
    } catch (error) {
        mostrarMensagem("Não foi possível carregar os pets salvos.", "erro");
        return null;
    }
}

function lerCookie(nome) {
    const prefixo = `${encodeURIComponent(nome)}=`;
    const cookie = document.cookie
        .split(";")
        .map((parte) => parte.trim())
        .find((parte) => parte.startsWith(prefixo));

    return cookie ? decodeURIComponent(cookie.slice(prefixo.length)) : null;
}

function gravarCookie(nome, valor, dias = 30) {
    const maxAge = Math.floor(dias * 24 * 60 * 60);
    document.cookie = `${encodeURIComponent(nome)}=${encodeURIComponent(valor)}; max-age=${maxAge}; path=/; samesite=lax`;
}
