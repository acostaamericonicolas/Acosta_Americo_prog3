class Carta {
    constructor(code, value, suit, imagen) {
        this.code = code;
        this.value = value;
        this.suit = suit;
        this.imagen = imagen;
    }

    toJsonString() {
        return JSON.stringify(this);
    }

    static createFromJsonString(json) {
        let objeto = JSON.parse(json);
        return new Carta(
            objeto.code,
            objeto.value,
            objeto.suit,
            objeto.imagen
        );
    }

    static guardarCarta(carta) {
        let cartas = localStorage.getItem("cartas");

        if (cartas == null) {
            cartas = [];
        } else {
            cartas = JSON.parse(cartas);
        }

        let existe = cartas.find(c => c.code == carta.code);

   
        if (!existe) {

            cartas.push(carta);

            localStorage.setItem(
                "cartas",
                JSON.stringify(cartas)
            );
        }
    }

    createHtmlElement() {

    let div = document.createElement("div");

    

    div.innerHTML = `
    
        <p>Code: ${this.code}</p>

        <a href="${this.imagen}" target="_blank">
            <img src="${this.imagen}" width="120">
        </a>

        <p>Suit: ${this.suit}</p>

        <p>Value: ${this.value}</p>

        <button onclick="guardarCarta()">
            Guardar
        </button>

    `;

    let boton = div.querySelector("button");

    boton.onclick = () => {
        Carta.guardarCarta(this);
    };

    return div;
    }

    

    

}