import readline from 'readline-sync';
import { Oficina } from './src/models/Oficina.js';

console.log("=== SISTEMA DE CONTROLE DE OFICINA MECANICA ===\n");

const ObjOficina = new Oficina();

ObjOficina.id = readline.questionInt("Digite o ID do carro: ");
ObjOficina.modelo = readline.question("Digite o modelo do carro: ");
ObjOficina.placa = readline.question("Digite a placa do carro: ");
ObjOficina.ano = readline.questionInt("Digite o ano do carro: ");
ObjOficina.kmPercorrido = readline.questionInt("Digite a kilo metragem percorrida: ");

ObjOficina.exibirRelatorio();