function carregar() {
    let msghora = document.getElementById('msghora');
    let img = document.getElementById('day');
    let date = new Date();
    let hora = date.getHours();
    let min = date.getMinutes();
    let seg = date.getSeconds();

    if(hora >= 18){
        msghora.innerHTML  =`Boa noite, são ${hora}:${min}:${seg}`
        img.src="./imgAtividade/noite.png"
        document.body.style.background = "#1724a0ff"
    }else if (hora >= 0 && hora < 12){
         msghora.innerHTML  =`Bom Dia, são ${hora}:${min}:${seg}`
        img.src="./imgAtividade/dia.png"
        document.body.style.background = "#c8db1bff"
    } else{
         msghora.innerHTML  =`Boa tarde, são ${hora}:${min}:${seg}`
        img.src="./imgAtividade/tarde.png"
        document.body.style.background = "#b65923ff"
    }

}

