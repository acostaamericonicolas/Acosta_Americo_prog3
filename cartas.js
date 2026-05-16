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

        const objeto = JSON.parse(json);

        return new Carta(
            objeto.code,
            objeto.value,
            objeto.suit,
            objeto.imagen
        );

    }

    createHtmlElement() {

        const contenedor = document.createElement("div");
        contenedor.classList.add("carta");

        const codigo = document.createElement("h2");
        codigo.textContent = this.code;

        const imagen =   document.createElement("img");
        imagen.src = this.imagen;
        imagen.addEventListener("click", () => {
            window.open(this.imagen, "_blank");
        });

        const suit = document.createElement("p");
        suit.textContent = `Suit: ${this.suit}`;

        const value = document.createElement("p");
        value.textContent = `Value: ${this.value}`;

        const botonGuardar =  document.createElement("button");
        botonGuardar.textContent = "Guardar";
        botonGuardar.addEventListener(
            "click",
            () => {
                Carta.guardarCarta(this);
            }
        );

        contenedor.appendChild(codigo);
        contenedor.appendChild(imagen);
        contenedor.appendChild(suit);
        contenedor.appendChild(value);
        contenedor.appendChild(botonGuardar);

        return contenedor;

    }

    static guardarCarta(carta) {
        let cartas = localStorage.getItem("cartas");
        if(cartas == null) {
            cartas = [];
        }
        else {
            cartas = JSON.parse(cartas);
        }

        const existe = cartas.some(
            c => c.code == carta.code
        );

        if(!existe) {

            cartas.push(carta);
            localStorage.setItem(
                "cartas",
                
                JSON.stringify(cartas)
            );
        
}

 

}}