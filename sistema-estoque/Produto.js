export class Produto {
    id;
    nome;
    preco;
    quantidade;

    exibirRelatorio() {
        console.log(`\n--- Cadastro de Produto ---`);
        console.log(`ID: ${this.id}`);
        console.log(`Nome: ${this.nome}`);
        console.log(`Preco: $${this.preco}`);
        console.log(`Quantidade: ${this.quantidade}`);
        console.log(`----------------------------\n`);
    }
    calcularValorTotalEmEstoque(){
        console.log(`\n--- Valor Total ---`);
        console.log(`$${this.quantidade * this.preco}.00`);
        console.log(`--------------------\n`);
    }
}
