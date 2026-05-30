const prompt = require("prompt-sync")();

let anoNascimento = parseInt(prompt("Digite o ano de nascimento: "));

// Ano atual (pode atualizar se quiser)
let anoAtual = 2026;

let idade = anoAtual - anoNascimento;

let categoria;

if (idade <= 12) {
    categoria = "Criança";
} else if (idade <= 17) {
    categoria = "Adolescente";
} else if (idade <= 59) {
    categoria = "Adulto";
} else {
    categoria = "Idoso";
}

console.log(`Idade: ${idade}`);
console.log(`Categoria: ${categoria}`);