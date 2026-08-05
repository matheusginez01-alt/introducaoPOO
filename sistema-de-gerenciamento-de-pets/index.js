import readline from 'readline-sync';
import { Pets } from './src/models/Pets.js';

console.log("=== SISTEMA DE GERENCIAMENTO DE PETS ===\n");

// 1. Instanciando o objeto na memória RAM
const ObjPet = new Pets();

// 2. Coletando dados do usuário via terminal
ObjPet.id = readline.questionInt("Digite o ID do Pet: ");
ObjPet.nome = readline.question("Digite o nome do Pet: ");
ObjPet.especie = readline.question("Digite a especie: ");
ObjPet.idade = readline.questionInt("Digite a idade do Pet: ");
ObjPet.peso = readline.questionInt("Digite o peso do Pet: ");

// 3. Processamento e Saída utilizando os métodos da Classe
ObjPet.exibirFicha();