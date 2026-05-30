const prompt = require("prompt-sync")();

// Entrada
let tamanho = prompt("Digite o tamanho da pizza (P, M ou G): ").toUpperCase();
let borda = prompt("Tipo de borda (tradicional ou recheada): ").toLowerCase();

let preco = 0;

// Preço pelo tamanho
switch (tamanho) {
    case "P":
        preco = 25;
        break;
    case "M":
        preco = 35;
        break;
    case "G":
        preco = 45;
        break;
    default:
        console.log("Tamanho inválido!");
}

// Se o tamanho for válido, calcula a borda
if (preco !== 0) {
    if (borda === "recheada") {
        preco += 8;
    } else if (borda !== "tradicional") {
        console.log("Tipo de borda inválido! Considerando tradicional.");
    }

    console.log(`Valor total do pedido: R$ ${preco.toFixed(2)}`);
}