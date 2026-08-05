export class pessoa {
    id;
    nome;
    endereco;
    profissao;
    cpf;
    rg;

    exibirRelatorio() {
        console.log(`\n--- Cadastro de usuário ---`);
        console.log(`ID: ${this.id}`);
        console.log(`Nome: ${this.nome}`);
        console.log(`Endereço: ${this.endereço}`);
        console.log(`Profissão: ${this.profissao}`);
        console.log(`CPF: ${this.cpf}`);
        console.log(`RG: ${this.rg}`);
        console.log(`----------------------------\n`);
    }
}