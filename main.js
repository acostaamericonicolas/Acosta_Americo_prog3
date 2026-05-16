let paginaActual = 1;

let historial = [];

async function cargarCartas() {

    const respuesta = await fetch("https://deckofcardsapi.com/api/deck/new/draw/?count=6");
    const datos = await respuesta.json();
    const cartasPagina = [];
    const contenedor = document.getElementById("cartas");
    
    contenedor.innerHTML = "";

    if(historial[paginaActual - 1]) {
        const cartasPagina = historial[paginaActual - 1];

        for(const carta of cartasPagina) {
            const elemento = carta.createHtmlElement();
            contenedor.appendChild(elemento);
        }

        return;
    }

    

    for(const dato of datos.cards) {

        const carta = new Carta(
            dato.code,
            dato.value,
            dato.suit,
            dato.image
        );

        cartasPagina.push(carta);
        const elemento = carta.createHtmlElement();
        contenedor.appendChild(elemento);

    }

    historial.push(cartasPagina);

}

function paginaSiguiente() {

    paginaActual++;
    cargarCartas();
}

function paginaAnterior() {

    if(paginaActual > 1) {
        paginaActual--;
        cargarCartas();
    }
}

const botonAnterior = document.getElementById("anterior");
const botonSiguiente = document.getElementById("siguiente");

botonAnterior.addEventListener("click", paginaAnterior);
botonSiguiente.addEventListener("click", paginaSiguiente);

cargarCartas();