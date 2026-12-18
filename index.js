import { Gerente } from "./Funcionarios/Gerente.js"
import { Diretor } from "./Funcionarios/Diretor.js"
import { Cliente } from "./Conta/Cliente.js"
import { SistemaAutenticacao } from "./SistemaAutenticacao.js"



const diretor = new Diretor("Rodrigo", 10.000, 12345678900)
diretor.cadastrarSenha("123456")
const loginDiretor = SistemaAutenticacao.login(diretor, "123456");
console.log(`Login Diretor: ${loginDiretor}`);
console.log(`Instância do Diretor:`);
console.dir(diretor, { depth: null, colors: true })
console.log("*".repeat(45));


const gerente = new Gerente("Ricardo", 5.000, 12345678980)
gerente.cadastrarSenha("123456")
const loginGerente = SistemaAutenticacao.login(gerente, "123456");
console.log(`Login Gerente: ${loginGerente}`);
console.log(`Instância do Gerente:`);
console.dir(gerente, { depth: null, colors: true })
console.log("*".repeat(45));



const cliente1 = new Cliente("malu", 12345698711, "senha123");
console.log(cliente1._senha);
const loginCliente = SistemaAutenticacao.login(cliente1, cliente1._senha);
console.log(`Login Cliente: ${loginCliente} <*>`);
console.log(`Instância do Cliente:`);
console.dir(cliente1, { depth: null, colors: true })
console.log("*".repeat(45));


