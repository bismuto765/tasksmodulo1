// Escreva um programa que pergunte a nota de um aluno (de 0 a 10)

const prompt = require("prompt-sync")();

let aluno = {
    nota: parseFloat(prompt("Digite a nota do aluno (de 0 a 10): "))
};

if (aluno.nota >= 7) {
    aluno.situacao = "Aprovado";
} else if (aluno.nota >= 5) {
    aluno.situacao = "Recuperação";
} else {
    aluno.situacao = "Reprovado";
}

console.log(`Situação do aluno: ${aluno.situacao}`);