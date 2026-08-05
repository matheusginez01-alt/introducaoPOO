export class Pizza{
    id;
    sabor;
    tamanho;
    quantidade;
    precoUnitario=45;

    calcularTotal() {
        return this.precoUnitario * this.quantidade;
    }

    exibirRecibo() {
        console.log(`\n--- RECIBO ---`);
        console.log(`Numero do pedido : ${this.id}`);
        console.log(`Tamanho da Pizza: ${this.tamanho}`);
        console.log(`Quantidade: ${this.quantidade}`);
        console.log(`Preco da Pizza: R$ ${this.precoUnitario}`);
        console.log(`${this.calcularTotal()}`);
        console.log(`----------------------------\n`);
    }
}