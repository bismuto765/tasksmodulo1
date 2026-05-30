const prompt = require("prompt-sync")();

// Entrada
let valor = parseFloat(prompt("Digite o valor da compra: "));

let desconto = 0;

// Regras de desconto
if (valor < 100) {
    desconto = 0;
} else if (valor <= 299.99) {
    desconto = 10;
} else if (valor <= 499.99) {
    desconto = 15;
} else {
    desconto = 20;
}

// Cálculo
let valorDesconto = valor * (desconto / 100);
let valorFinal = valor - valorDesconto;

// Saída
console.log(`Valor original: R$ ${valor.toFixed(2)}`);
console.log(`Desconto aplicado: ${desconto}%`);
console.log(`Valor do desconto: R$ ${valorDesconto.toFixed(2)}`);
console.log(`Valor final a pagar: R$ ${valorFinal.toFixed(2)}`);