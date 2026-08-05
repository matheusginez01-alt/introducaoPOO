import readline from 'readline-sync';
import { Pizza } from './src/models/Pizza.js';

console.log("=== SISTEMA DE PEDIDOS ===\n");

const ObjPizza = new Pizza();

ObjPizza.id = readline.questionInt("Digite o numero do Pedido: ");
ObjPizza.sabor = readline.question("Digite o Sabor da Pizza: ");
ObjPizza.tamanho = readline.question("Digite o tamanho da Pizza (P M G): ");
ObjPizza.quantidade = readline.questionInt("Digite a quantidade de Pizzas do Pedido: ");

ObjPizza.exibirRecibo();