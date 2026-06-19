console.log("log caricato");

const appartamento = {
    metratura: 140,
    piano: 3,
    numeroStanze: 4,
    terazzo: 40,
    claseEnergetica: "B",
    prezzo: 1000000,
    getPrezzoMetro() {
        return this.prezzo / this.metratura
    }
}


// console.log(appartamento.getPrezzoMetro());
