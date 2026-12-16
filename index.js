import { Cliente } from "./Cliente.js"
import { Conta } from "./Conta.js";
import { ContaCorrente } from "./ContaCorrente.js";
import { ContaPoupanca } from "./ContaPoupanca.js";

const cliente1 = new Cliente("Ricardo", 11122233309);


const cc = new ContaCorrente(0,cliente1, 1001);
cc.depositar(500);
cc.sacar(100);

const cp = new ContaPoupanca(0,cliente1, 1001);
cp.depositar(50);
cp.sacar(10);


const conta = new Conta(0, cliente1, 1001);
console.log(conta);
console.log(cc);
console.log(cp);