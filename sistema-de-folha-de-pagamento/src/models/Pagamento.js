export class Pagamento{
    id;
    nome;
    cargo;
    salarioBase;
    horasExtras;

    calcularValorHoraExtra() {
        return (this.salarioBase /220)*1.5;
    }
    calcularSalarioFinal(){
        return (this.horasExtras*this.calcularValorHoraExtra())+this.salarioBase;
    }
    exibirHolerite() {
        console.log(`\n--- HOLERITE ---`);
        console.log(`ID: ${this.id}`);
        console.log(`Nome: ${this.nome}`);
        console.log(`Cargo: ${this.cargo}`);
        console.log(`Salario: ${this.salarioBase}`);
        console.log(`Valor da hora extra: ${this.calcularValorHoraExtra()}`);
        console.log(`Quantidade de horas extras: ${this.horasExtras}`);
        console.log(`Valor Liquido: R$ ${this.calcularSalarioFinal()}`);
        console.log(`----------------------------\n`);
    }
}