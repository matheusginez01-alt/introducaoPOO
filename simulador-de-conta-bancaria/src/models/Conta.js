export class Conta {
    id;
    titular;
    saldo=0;

    depositar(valor) {
        this.saldo += valor;
    }
    sacar(valor) {
        if (valor <= this.saldo) {
            this.saldo -= valor;
        } else {
            console.log("Saldo insuficiente!");
        }
    }
    exibirSaldo() {
        console.log("\n=== RELATÓRIO ===");
        console.log(`Número da Conta: ${this.ID}`);
        console.log(`Nome do titular da conta: ${this.titular}`);
        console.log(`Saldo da conta: R$ ${this.saldo}`);
    }
}