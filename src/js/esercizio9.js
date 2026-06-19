console.log("script caricato");

const castelloCasiglio = {
    getData: new Date().getDate,
    orarioPersonale: [
        {
            orarioPersonaleCastello:
            {
                entrata: "12:00",
                pausa: "14:00 - 14:30",
                uscita: "00:00"
            }
        },
        {
            orarioPersonaleCatering:
            {
                partenzaMilano: "15:00",
                entrata: "16:00",
                uscita: "00:00"
            }
        }
    ],
    divisaTuttoPersonale: ["pantalone nero", "camicia bianca", "cravata nera", "grembiule nero senza pettorina", "scarpe da sala nere"],
    orarioArrivoOspiti: "16:30",
    orarioProgrammaServizio: {
        orarioAperitivo: "16.30(al arrivo dei ospiti) - 19.00",
        orarioCena: [
            {
                portate: {
                    primaPortata: "19.30",
                    secondaPortata: "20.30"
                }
            },
            {
                torta: {
                    entrataDellaTorta: "22.00",
                    taglioTorta: "22.30/22.45"
                }
            }
        ]
    }
}
