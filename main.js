async function cargarCartas() {
    let inicio = (pagina - 1) * 6;


    let respuesta = await fetch(
        "https://deckofcardsapi.com/api/deck/new/draw/?count=52"
    );

    let datos = await respuesta.json();


    let contenedor = document.getElementById("cartas");

    contenedor.innerHTML = "";


    for (let i = inicio; i < inicio + 6; i++) {
        let c = datos.cards[i];

        if (c != undefined) {

            let carta = new Carta(
                c.code,
                c.value,
                c.suit,
                c.image
            );
            let elemento = carta.createHtmlElement();
            contenedor.appendChild(elemento);
        }
    }
}


function paginaSiguiente() {

    pagina++;

    cargarCartas();
}

function paginaAnterior() {
    if (pagina > 1) {
        pagina--;
        cargarCartas();
    }
}



document
    .getElementById("siguiente")
    .onclick = paginaSiguiente;
document
    .getElementById("anterior")
    .onclick = paginaAnterior;



function guardarCarta() {
    alert("Carta guardada");
    }



cargarCartas();