console.log("script caricato");


const datiCarta = {
    nome: "eugen traian",
    cognome: "mindras",
    cvc: 963,
    dataScadenza: [
        { mese: 12 }, { anno: 2032 }],
    getYearsToGo() {
        return this.dataScadenza[1].anno - new Date().getFullYear()
    }
}
