const entrada = require('prompt-sync')({ sigint: false });

function soma(a, b) {
    return a + b;
}

function sub(a, b) {
    return a - b;
}

function mult(a, b) {
    return a * b;
}

function div(a, b) {
    if (b === 0) {
        return "Não tem como dividir por zero.";
    }
    return a / b;
}

let cont = true;

while (cont) {

    console.log("1 - Soma");
    console.log("2 - Subtração");
    console.log("3 - Multiplicação");
    console.log("4 - Divisão");
    console.log("5 - Sair");

    let escolha = entrada("Escolha uma opção: ");
    let result;

    if (escolha === "5") {
        console.log("Encerra.");
        cont = false;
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

        console.log("Resultado: " + result);
    } else {
        console.log("Opção inválida!");
    }
}
