const prompt = require("prompt-sync")();

// Entrada de dados
let salario = parseFloat(prompt("Digite o salário mensal: "));
let percentual = parseFloat(prompt("Digite o percentual de aumento (%): "));

// Regra: se salário < 1500, dobra o aumento
if (salario < 1500) {
    percentual = percentual * 2;
}

// Cálculo do novo salário
let aumento = salario * (percentual / 100);
let novoSalario = salario + aumento;

// Saída
console.log(`Novo salário: R$ ${novoSalario.toFixed(2)}`);