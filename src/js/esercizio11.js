console.log("log caricato");


const carrello = {
    prodotti: [
        {
            id: "prod1",
            nome: "Nome prodotto",
            immagine: "url-immagine.jpg", // ? chiedere al prof se si puo fare
            prezzoUnitario: 29
        },
        {
            id: "prod2",
            nome: "Nome prodotto",
            immagine: "url-immagine.jpg",
            prezzoUnitario: 46
        }
    ],
    riepilogo: {
        subtotale: 75.00,
        sconto: 0,
        spedizione: 3.90,
        getIva() {
            return this.subtotale * 22 / 100
        },
        getTotale() {
            return this.subtotale + this.spedizione + this.getIva()
        }
    }
};