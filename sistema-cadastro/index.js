import readline from 'readline-sync';
import { pessoa } from './pessoa.js';

console.log("=== SISTEMA DE CADASTRO ===\n");

const Objpessoa = new pessoa();
const pessoa2 = new pessoa();

 Objpessoa.id = readline.questionInt("Digite o ID da pessoa: ");
 Objpessoa.nome = readline.question("Digite o seu nome: ");
 Objpessoa.endereco = readline.question("Digite seu endereco: ");
 Objpessoa.profissao = readline.question("Digite a sua profissao: ");
 Objpessoa.cpf = readline.questionInt("Digite seu CPF: ");
 Objpessoa.rg = readline.questionInt("Digite seu RG: ");

 console.log("\nProcessando regras de negócio...");
 Objpessoa.exibirRelatorio();

 pessoa2.id = readline.questionInt("Digite o ID da pessoa: ");
 pessoa2.nome = readline.question("Digite o seu nome: ");
 pessoa2.endereco = readline.question("Digite seu endereco: ");
 pessoa2.profissao = readline.question("Digite a sua profissao: ");
 pessoa2.cpf = readline.questionInt("Digite seu CPF: ");
 pessoa2.rg = readline.questionInt("Digite seu RG: ");

 console.log("\nProcessando regras de negócio...");
 pessoa2.exibirRelatorio();

// para caracteres especiais digitar chcp 65001