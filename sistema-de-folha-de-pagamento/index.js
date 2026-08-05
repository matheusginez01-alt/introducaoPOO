import readline from 'readline-sync';
import { Pagamento } from './src/models/Pagamento.js';

console.log("=== SISTEMA DE FOLHA DE PAGAMENTO ===\n");

// 1. Instanciando o objeto na memória RAM
const ObjPagamento = new Pagamento();

// 2. Coletando dados do usuário via terminal
ObjPagamento.id = readline.questionInt("Digite o ID do funcionario: ");
ObjPagamento.nome = readline.question("Digite o nome do funcionario: ");
ObjPagamento.cargo = readline.question("Digite o cargo do funcionario: ");
ObjPagamento.salarioBase = readline.questionInt("Digite seu salario: ");
ObjPagamento.horasExtras = readline.questionInt("Digite a quantidade de horas extras feitas: ");

ObjPagamento.exibirHolerite();