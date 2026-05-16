let cartas = [];

const cartasGuardadas =
    localStorage.getItem("cartas");
if(cartasGuardadas != null) {
    const array =
        JSON.parse(cartasGuardadas);
    for(const objeto of array) {
        const carta =
            Carta.createFromJsonString(
                JSON.stringify(objeto)
            );
        cartas.push(carta);
    }

}

function mostrarCartas() {
    const contenedor = document.getElementById("cartas");
    contenedor.innerHTML = "";

    for(const carta of cartas) {
        const elemento = carta.createHtmlElement();
        contenedor.appendChild(elemento);

    }

}

function ordenarPorSuit() {

    cartas.sort((a, b) => {
        return a.suit.localeCompare(
            b.suit
        );
    });

    mostrarCartas();

}

function ordenarPorValue() {

    cartas.sort((a, b) => {
        return a.value.localeCompare(
            b.value
        );
    });

    mostrarCartas();

}

const botonSuit = document.getElementById("ordenSuit");
const botonValue = document.getElementById("ordenValue");

botonSuit.addEventListener("click",
    
    ordenarPorSuit
);

botonValue.addEventListener(
    "click",
    ordenarPorValue
);

mostrarCartas();