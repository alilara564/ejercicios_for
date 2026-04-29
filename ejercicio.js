

function listaNumeros(){
    for(let i = 0; i < 3; i++){
        console.log(i);
    }
}

function activar(numEjercicio){

    if (numEjercicio == 1){
        listaNumeros();
    }
    else if (numEjercicio == 2){
        listaNumerosReversa();
    }
    else if (numEjercicio == 3){
        listaNumerosImpares();
    }
}

function listaNumerosReversa(){
    for(let i = 3; i > 0; i--){
        console.log(i);
    }
}

function listaNumerosImpares(){
    for(let i = 1; i < 9; i += 2){
        console.log(i);
    }
}