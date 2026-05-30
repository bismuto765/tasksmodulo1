const prompt = require("prompt-sync")();

let horas = parseInt(prompt("Digite quantas horas o veículo ficou estacionado: "));

let valor = 0;

switch (true) {
    case (horas === 1):
        valor = 8;
        break;

    case (horas === 2):
        valor = 8 + 6;
        break;

    case (horas === 3):
        valor = 8 + 6 + 4;
        break;

    case (horas > 3):
        valor = 8 + 6 + 4 + ((horas - 3) * 2);
        break;

    default:
        console.log("Tempo inválido!");
}

// Saída
if (horas > 0) {
    console.log(`Tempo total: ${horas} hora(s)`);
    console.log(`Valor a pagar: R$ ${valor.toFixed(2)}`);
}