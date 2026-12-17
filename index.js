import { Gerente } from "./Funcionarios/Gerente.js"
import { Diretor } from "./Funcionarios/Diretor.js"
import { SistemaAutenticacao } from "./SistemaAutenticacao.js"

const diretor = new Diretor("Rodrigo", 10.000, 12345678900)
diretor.cadastrarSenha("123456")
const gerente = new Gerente("Ricardo", 5.000, 12345678980)
gerente.cadastrarSenha("123456")


const loginGerente = SistemaAutenticacao.login(gerente, "123456");
const loginDiretor = SistemaAutenticacao.login(diretor, "123456");

console.log(loginDiretor);
console.log(loginGerente);