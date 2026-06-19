console.log("log caricato");

const partita = {
    punteggioCasa: 1,
    punteggioOspiti: 2,
    squadraCasa: "steaua",
    squadraOspiti: "FC brasov",
    minutaggio: 65,
    cambiCasa: [
        { nome: "gigi", numero: 7 },
        { nome: "becali", numero: 9 },
        { nome: "chivu", numero: 10 }],
    cambiOspiti: [
        { nome: "adrian", numero: 10 },
        { nome: "mutu", numero: 8 },
        { nome: "alex", numero: 27 }]
}

console.log(partita.cambiCasa[1].numero);

