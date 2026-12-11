/*
mudar o tema da pagina
armazenar tudo no localStorage de forma que ele nao mude ao recarregar
restaura a busca e filtro do sessionStorage
*/
//import lerCookie from 'armazenamento.js';
let tema_atual = "tema-escuro";
function aplicarPreferencias(){
    let novo_tema = document.body.classList.toggle(localStorage.getItem(tema_atual));
    localStorage.setItem(novo_tema);
}
function darBoasVindas(nome = 'visitante'){
    return `Olá, ${nome}! bem-vindo ao site.`
}