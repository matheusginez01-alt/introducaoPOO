import readline from 'readline-sync';
import { Notas } from './src/models/Notas.js';

console.log("=== SISTEMA DE NOTAS DE ALUNOS ===\n");

const ObjNota = new Notas();

// 2. Coletando dados do usuário via terminal
ObjNota.id = readline.questionInt("Digite a matricula do aluno: ");
ObjNota.nome = readline.question("Digite o nome do aluno: ");
ObjNota.nota1 = readline.questionFloat(`Digite a 1ºnota: `);
ObjNota.nota2 = readline.questionFloat(`Digite a 2ºnota: `);

ObjNota.exibirRelatorio();