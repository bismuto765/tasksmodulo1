const prompt = require("prompt-sync")();

// Entrada de dados
let n1 = parseInt(prompt("Digite o primeiro número: "));
let n2 = parseInt(prompt("Digite o segundo número: "));
let n3 = parseInt(prompt("Digite o terceiro número: "));

// Descobrindo o maior número
let maior;

if (n1 >= n2 && n1 >= n3) {
    maior = n1;
} else if (n2 >= n1 && n2 >= n3) {
    maior = n2;
} else {
    maior = n3;
}

// Saída
console.log(`O maior número é: ${maior}`);