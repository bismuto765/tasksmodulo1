const prompt = require("prompt-sync")();

// Entrada
let n1 = parseFloat(prompt("Digite o primeiro número: "));
let n2 = parseFloat(prompt("Digite o segundo número: "));
let operacao = prompt("Digite a operação (+, -, *, /): ");

let resultado;

switch (operacao) {
    case "+":
        resultado = n1 + n2;
        break;

    case "-":
        resultado = n1 - n2;
        break;

    case "*":
        resultado = n1 * n2;
        break;

    case "/":
        if (n2 === 0) {
            console.log("Erro: divisão por zero não é permitida.");
        } else {
            resultado = n1 / n2;
        }
        break;

    default:
        console.log("Operação inválida!");
        break;
}

// Exibe o resultado somente se for válido
if (resultado !== undefined) {
    console.log(`Resultado: ${resultado}`);
}