function lerCookie(nome){
    const ck = document.cookie.startsWith(`${nome}`)
    // todo cookie precisa ter um sinalzinho de = pra ir separando
    return ck? ck.split("=")[1] : null;
}
function gravarCookie(nome, valor, data){
    document.cookie = `${nome}=${valor}; max-age=${data}`;
}