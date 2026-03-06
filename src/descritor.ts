import Empresa from "./empresa";

export default class Descritor {
    descrever(empresa: Empresa): void {
        console.log(`Razão Social: ${empresa.razaoSocial}`)
        console.log(`Nome Fantasia: ${empresa.nomeFantasia}`)
        console.log(`CNPJ: ${empresa.cnpj}`)
        console.log(`Endereço`)
        console.log(`Rua: ${empresa.endereco.rua} Bairro: ${empresa.endereco.bairro} Cidade: ${empresa.endereco.cidade} Numero: ${empresa.endereco.numero}`)
        console.log(`Funcionários: ${empresa.funcionarios}`)

        empresa.funcionarios.forEach(func => {
            console.log(`Nome: ${func.nome}`)
            console.log(`Matricula: ${func.matricula}`)
            console.log(`CPF: ${func.cpf}`)
            console.log(`Rua: ${func.endereco.rua} Bairro ${func.endereco.bairro} Cidade: ${func.endereco.cidade} Numero: ${func.endereco.numero} `)
        })
    }
}