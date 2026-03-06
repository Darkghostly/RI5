import Descritor from "./descritor";
import Empresa from "./empresa";
import Endereco from "./endereco";
import Funcionario from "./funcionario";
import Telefone from "./telefone";


let endereco = new Endereco(123, 'Av. Paulista', 'Jardim Paulista', 'São Paulo')
let telefone = new Telefone('011', '9-9999-9999')
let funcionario = new Funcionario('Tony Stark', '123456789', '999.999.999-00', endereco, telefone)

let funcionarios = [funcionario]
let telefones = [telefone]

let empresa = new Empresa('ABC LTDA', 'Mercado online', '123.456.789/0001-12', endereco, funcionarios, telefones)

let descritor = new Descritor()
descritor.descrever(empresa)