# Os 4 pilares da Programação Orientada a Objetos

## 1. Abstração

A abstração consiste em representar elementos do mundo real dentro de um sistema, considerando apenas as características e os comportamentos que são relevantes para o contexto da aplicação.

Antes de criar uma classe, precisamos entender o papel daquele objeto dentro do sistema e definir o que ele precisa representar e realizar.

Podemos dividir essa definição em três pontos:

**IDENTIDADE**
- É o que permite identificar um objeto dentro do sistema.
- Cada objeto pode possuir uma identificação única, evitando confusões entre diferentes registros.
- Em programação, essa identificação pode ser representada por um ID, CPF, código etc.
- O nome de uma classe também precisa ser definido dentro de um contexto, respeitando as regras de organização da linguagem.

**CARACTERÍSTICAS**
- São os elementos que descrevem o objeto.
- Na programação orientada a objetos, essas características são representadas por propriedades (atributos).
- Exemplo: um funcionário pode possuir nome, CPF e salário.

**COMPORTAMENTOS**
- São as ações que o objeto pode executar.
- Na programação orientada a objetos, essas ações são representadas por métodos.
- Exemplo: um funcionário pode receber uma bonificação ou autenticar-se no sistema.

---

## 2. Encapsulamento

O encapsulamento consiste em proteger os dados internos de um objeto e controlar como eles podem ser acessados ou modificados.

Em vez de permitir que qualquer parte do sistema altere diretamente as propriedades de um objeto, podemos restringir esse acesso e disponibilizar métodos responsáveis por realizar essas operações.

Uma das formas de implementar isso é utilizando propriedades privadas e métodos especiais chamados **getters e setters**.

- Getter: permite consultar o valor de uma propriedade.
- Setter: permite modificar o valor de uma propriedade, podendo aplicar validações antes da alteração.

Essa abordagem ajuda a proteger os dados e garante que o objeto mantenha suas regras de funcionamento.

**Exemplo do mundo real:**

Quando apertamos o botão de ligar de uma televisão, não precisamos conhecer todo o funcionamento interno do aparelho. Apenas utilizamos uma interface que permite executar aquela ação.

Na programação, a ideia é semelhante: utilizamos os métodos disponibilizados pelo objeto sem precisar conhecer todos os detalhes de sua implementação interna.

---

## 3. Herança

A herança permite que uma classe aproveite características e comportamentos definidos em outra classe, evitando a duplicação desnecessária de código.

Na programação orientada a objetos, temos dois conceitos importantes:

- **Superclasse (classe pai):** define características e comportamentos que podem ser compartilhados.
- **Subclasse (classe filha):** herda essas características e comportamentos, podendo também adicionar novas propriedades e implementar comportamentos próprios.

**Exemplo:**

Imagine uma classe `Funcionario` que possui nome, salário e um método para calcular bonificação.

Podemos criar as classes `Gerente` e `Diretor` como subclasses de `Funcionario`.

Assim, ambas aproveitam o que já foi definido na classe pai, sem precisar reescrever tudo.

---

## 4. Polimorfismo

Polimorfismo significa **"muitas formas"** e representa a capacidade de objetos diferentes responderem à mesma operação de maneiras diferentes.

Na prática, uma classe filha pode sobrescrever (override) um método herdado da classe pai, implementando um comportamento específico.

**Exemplo:**

- A classe `Conta` possui o método `sacar()`, responsável por realizar um saque.
- As classes `ContaSalario`, `ContaCorrente` e `ContaPoupanca` podem implementar suas próprias regras de saque.
- Assim, todas possuem o método `sacar()`, mas cada uma pode executá-lo de maneira diferente.

Isso permite trabalhar com diferentes tipos de objetos utilizando uma mesma interface, sem precisar conhecer todos os detalhes de implementação de cada classe.

---
