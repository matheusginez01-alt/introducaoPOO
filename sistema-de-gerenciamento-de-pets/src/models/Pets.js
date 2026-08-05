export class Pets{
    id;
    nome;
    especie;
    idade;
    peso;

    // Métodos (Comportamentos da regra de negócio)
    verificarSaude() {
       if(this.peso <= 2){
        return ("abaixo do peso");
       }
       else{
        return ("peso normal");
       }
    }

    exibirFicha() {
        console.log(`\n--- RELATÓRIO DE FICHAS ---`);
        console.log(`ID: ${this.id}`);
        console.log(`Nome: ${this.nome}`);
        console.log(`Especie: ${this.especie}`);
        console.log(`Idade: ${this.idade} anos`);
        console.log(`Peso: ${this.peso} Kg`);
        console.log(`Status da Saude: ${this.verificarSaude()}`);
        console.log(`----------------------------\n`);
    }
}