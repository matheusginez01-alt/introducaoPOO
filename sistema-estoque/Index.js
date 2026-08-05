import readline from 'readline-sync';
import { Produto } from './Produto.js';

console.log("=== SISTEMA DE ESTOQUE ===\n");

const ObjProduto = new Produto();

 ObjProduto.id = readline.questionInt("Digite o ID do produto: ");
 ObjProduto.nome = readline.question("Digite o nome do produto: ");
 ObjProduto.preco = readline.questionInt("Digite o preco do produto: ");
 ObjProduto.quantidade = readline.questionInt("Digite a quantidade: ");

 ObjProduto.exibirRelatorio();
 ObjProduto.calcularValorTotalEmEstoque();