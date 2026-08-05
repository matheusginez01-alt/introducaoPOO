import readline from 'readline-sync';
import { Conta } from './src/models/Conta.js';

console.log("=== SIMULADOR DE CONTA BANCÁRIA ===\n");

const ObjConta = new Conta();

ObjConta.id = readline.questionInt("Digite o ID: ");
ObjConta.titular = readline.question("Digite o nome do titular: ");

let valorDeposito = readline.questionFloat("Digite o valor do deposito: ");
ObjConta.depositar(valorDeposito);

let valorSaque = readline.questionFloat("Digite o valor do saque: ");
ObjConta.sacar(valorSaque);

ObjConta.exibirSaldo();