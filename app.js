let numeroSecreto = 0   ;
let intentos = 0;
let numeroSorteados = [];
let numeroMaximo = 10;
let juegojugados=0;
function asignarTextoElemento( selector,texto){
       let elementoHtml = document.querySelector(selector);
       elementoHtml.innerHTML = texto;
       return;

    }

 
function verificarIntento() {
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);
    console.log(`El numero de intentos es: ${intentos}`);
    if (numeroUsuario === numeroSecreto) {
        asignarTextoElemento('p',`Felicidades, adivinaste el numero secreto en ${intentos}  ${(intentos === 1) ? 'intento' : 'intentos'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
        juegojugados++;
    } else if (numeroUsuario < numeroSecreto) {
        
        asignarTextoElemento('p','El numero secreto es mayor');
        intentos++;
        limpiarCaja();
    }
    else if (numeroUsuario > numeroSecreto) {
        asignarTextoElemento('p','El numero secreto es menor');
        intentos++;
        limpiarCaja();
    }
    return;
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo ) + 1;
    // si el numero generado esta incluido en las lista hacemos un operacion 
    console.log(`El numero generado es: ${numeroGenerado}`);
    console.log(`Los numeros sorteados son: ${numeroSorteados}`);
    //si ya sorteamos todos los numeros posibles, reiniciamos la lista de numeros sorteados
    if (numeroSorteados.length === numeroMaximo) {
        numeroSorteados = [];
        asignarTextoElemento('p', 'Todos los numeros han sido sorteados, reiniciando la lista de numeros sorteados.');
    }else{

        // si el numero generado ya esta en la lista de numeros sorteados, volvemos a generar un numero
        if (numeroSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            numeroSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }

}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}


function condicionesIniciales() {
    asignarTextoElemento('h1','Juego del numero secreto');
    asignarTextoElemento('p',`Adivina el numero secreto entre 1 y ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
    document.getElementById('reiniciar').setAttribute('disabled', 'true');
    
}

function reiniciarJuego() {
    // Reiniciar el juego
    //deabilitar el boton reiniciar
    //reiniciar el numero secreto
    //reinicliar los intentos
    // limpirar el input
    limpiarCaja();
    condicionesIniciales();
}

condicionesIniciales();
console.log(`El numero secreto es: ${numeroSecreto}`);
