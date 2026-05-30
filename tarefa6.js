const prompt = require("prompt-sync")();

// Entrada
let valor = parseInt(prompt("Digite o valor do saque (múltiplo de 10): "));

// Validação básica
if (valor % 10 !== 0 || valor <= 0) {
    console.log("Valor inválido! Digite um múltiplo de 10.");
} else {

    let cedulas100 = Math.floor(valor / 100);
    valor = valor % 100;

    let cedulas50 = Math.floor(valor / 50);
    valor = valor % 50;

    let cedulas20 = Math.floor(valor / 20);
    valor = valor % 20;

    let cedulas10 = Math.floor(valor / 10);
    valor = valor % 10;

    console.log("Cédulas entregues:");
    console.log(`R$100: ${cedulas100}`);
    console.log(`R$50: ${cedulas50}`);
    console.log(`R$20: ${cedulas20}`);
    console.log(`R$10: ${cedulas10}`);
}