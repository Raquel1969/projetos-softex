// Implementando o input
const entrada = require('prompt-sync')({ sigint: false });

// Construção das operações aritméticas

// Soma
function soma(a, b) {
    return a + b;
}

// Subtração
function sub(a, b) {
    return a - b;
}

// Multiplicação
function mult(a, b) {
    return a * b;
}

//Divisão
function div(a, b) {
    if (b === 0) {
        return "Não tem como dividir por zero.";
    }
    return a / b;
}

// Variável para continuar o código
let cont = true;

// Implementando a lógica da calculadora
while (cont) {

    // Escolhas
    console.log("1 - Soma");
    console.log("2 - Subtração");
    console.log("3 - Multiplicação");
    console.log("4 - Divisão");
    console.log("5 - Sair");

    let escolha = entrada("Escolha uma opção: ");
    let result;

    // Se a escolha do usuário for 5, cont se torna false  e encerra o programa.
    if (escolha === "5") {
        console.log("Encerra.");
        cont = false;
    // Caso contrário, seja 1, 2, 3 ou 4 começa a parte do cálculo.
    } else if (escolha === "1" || escolha === "2" || escolha === "3" || escolha === "4") {
        let num1 = parseFloat(entrada("Digite o primeiro número: "));
        let num2 = parseFloat(entrada("Digite o segundo número: "));

        if (escolha === "1") {
            result = soma(num1, num2);
        } else if (escolha === "2") {
            result = sub(num1, num2);
        } else if (escolha === "3") {
            result = mult(num1, num2);
        } else if (escolha === "4") {
            result = div(num1, num2);
        }

    // Retorna o resultado da operação. Caso nenhuma opção válida tenha sido escolhida, retorna "Opção inválida!".
        console.log("Resultado: " + result);  
    } else {
        console.log("Opção inválida!");
    }
}
