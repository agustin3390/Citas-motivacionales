const citaElem = document.getElementById('cita')
const autorElem = document.getElementById('autor')
const botonElem = document.getElementById('boton-cambiar-cita')

function generarIndiceAleatorio(min,max){
    return Math.floor(Math.random() * (max - min) + min)
}

function actualizarCita(){
    let indiceAleatorio = generarIndiceAleatorio(0,citas.length)
    citaElem.innerText=`"${citas[indiceAleatorio].texto}"`
    autorElem.innerHTML= citas[indiceAleatorio].autor
}

botonElem.addEventListener('click', actualizarCita)