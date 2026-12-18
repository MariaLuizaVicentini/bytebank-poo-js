# Os 4 pilares da Programação Orientada a Objetos

## Abstração

A abstração consiste em um dos pontos mais importantes dentro de qualquer linguagem Orientada a Objetos. Como estamos lidando com uma representação de um objeto real, temos que imaginar o que esse objeto irá realizar dentro de nosso sistema.

São três pontos que devem ser levados em consideração nessa abstração:

IDENTIDADE
- O primeiro ponto é darmos uma identidade ao objeto que iremos criar.
- Essa identidade deve ser única dentro do sistema para que não haja conflito.
- Na maior parte das linguagens, há o conceito de pacotes (ou namespaces)
- Nessas linguagens, a identidade do objeto não pode ser repetida dentro do pacote, e não necessariamente no sistema inteiro

CARACTERISTICAS
- A segunda parte diz respeito a características do objeto.
- Como sabemos, no mundo real qualquer objeto possui elementos que o definem.
- Dentro da programação orientada a objetos, essas características são nomeadas propriedades.

COMPORTAMENTO
- a terceira parte é definirmos as ações que o objeto irá executar
- Essas ações, ou eventos, são chamados métodos

---
## Encapsulamento

O encapsulamento é uma das principais técnicas que define a programação orientada a objetos. Se trata de um dos elementos que adicionam segurança à aplicação em uma programação orientada a objetos pelo fato de esconder as propriedades.

A maior parte das linguagens orientadas a objetos implementam o encapsulamento baseado em propriedades privadas, ligadas a métodos especiais chamados getters e setters, que irão retornar e setar o valor da propriedade, respectivamente.

Essa atitude evita o acesso direto a propriedade do objeto, adicionando uma outra camada de segurança à aplicação.

Para fazermos um paralelo com o que vemos no mundo real, temos o encapsulamento em outros elementos. Por exemplo, quando clicamos no botão ligar da televisão, não sabemos o que está acontecendo internamente. Podemos então dizer que os métodos que ligam a televisão estão encapsulados.

---

## Herança


O reuso de código é uma das grandes vantagens da programação orientada a objetos. Muito disso se dá por uma questão que é conhecida como herança.

Uma superclasse possui propriedades e metodos, e uma subclasse herda essas caracteristicas e comportamento. 

--

## Poliformismo

Na natureza, existem animais capazes de alterar sua forma conforme a necessidade. É dessa ideia que vem o conceito de polimorfismo na orientação a objetos.

Polimorfismo significa **"muitas formas"** e representa a capacidade de algo assumir diferentes formas ou comportamentos.

Na prática, permite que classes filhas herdem um método de uma classe pai e implementem seu próprio comportamento, alterando seu funcionamento interno.

**Exemplo:**
- A classe `Conta` possui o método `sacar()`, responsável por realizar um saque.
- As classes `ContaSalario`, `ContaCorrente` e `ContaPoupanca` herdam esse método, mas podem implementar suas próprias regras e taxas de saque.