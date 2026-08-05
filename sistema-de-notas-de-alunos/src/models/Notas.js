export class Notas{
    id;
    nome;
    nota1;
    nota2;

    calcularMedia() {
        this.calcularMedia = (this.nota1 + this.nota2) /2;
        if (this.calcularMedia >= 7){
            return `Aluno Aprovado`
        }
        else{
            return `Aluno Reprovado`
        }
    }

    exibirRelatorio() {
        console.log(`\n--- MEDIA DO ALUNO ---`);
        console.log(`Matricula do aluno: ${this.id}`);
        console.log(`Nome do aluno: ${this.nome}`);
        console.log(`1º nota: ${this.nota1}`);
        console.log(`2º nota: ${this.nota2}`);
        console.log(`${this.calcularMedia()}`);
        console.log(`----------------------------\n`);
    }
}