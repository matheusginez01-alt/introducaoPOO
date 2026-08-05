export class Oficina{
    id;
    modelo;
    placa;
    ano;
    kmAtual=0;
    kmPercorrido;

    registrarViagem(kmPercorrido) {
        return this.kmAtual += kmPercorrido 
    }
    verificarRevisao(){
        if(this.kmAtual <= 10000){
            return`=== Alerta! ===
 Revisao Necessaria`
        } 
        else{
            return `Tudo Certo!`
        }
    }
    exibirRelatorio() {
        console.log(`\n--- RELATÓRIO DO CARRO ---`);
        console.log(`ID: ${this.id}`);
        console.log(`Modelo do veiculo: ${this.modelo}`);
        console.log(`Placa do veiculo: ${this.placa}`);
        console.log(`Ano do veiculo: ${this.ano}`);
        console.log(`${this.verificarRevisao()}`);
        console.log(`----------------------------\n`);
    }
}