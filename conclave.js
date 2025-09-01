const entrada = require('prompt-sync')({ sigint: false });

// Cadastro dos cardeais utilizando Array e adicionando com push.
let cardeais = [];
for (let i = 0; i < 5; i++) {
    let nome = entrada("Digite o nome do cardeal " + (i + 1) + ": ");
    cardeais.push(nome); // só guarda o nome
}

// Mostra cardeais cadastrados, enquanto cardeais for menor do que o número dos elementos do Array, adiciona mais 1.
console.log("\n Cardeais Cadastrados");
for (let i = 0; i < cardeais.length; i++) {
    console.log((i + 1) + " - " + cardeais[i]);
}

// Inicia sem eleitos e com 0 votos
let eleito = false;

while (!eleito) {
    // zera os votos
    let votos = [0, 0, 0, 0, 0];

    console.log("\nNova Rodada de Votação");

    // Criação das colunas com índices e nomes com a repetição da votação
    for (let i = 0; i < cardeais.length; i++) {
        console.log("\nMenu de votação:");
        for (let j = 0; j < cardeais.length; j++) {
            console.log((j + 1) + " - " + cardeais[j]);
        }

        // Lógica da votação, onde se for menor que 1 ou maior que 5, ou sem voto, ele repete o código. Se votar, ele acumula
        let voto = 0;
        while (voto < 1 || voto > 5 || isNaN(voto)) {
            voto = parseInt(entrada("Cardeal " + cardeais[i] + ", digite o número do seu voto: "));
        }

        votos[voto - 1] = votos[voto - 1] + 1; // acumula voto, como o indice começa em 0, ele tem que colocar -1 para colocar no indice certo(Exemplo para votar no 3 = 3-1=2, 2 corresponde 3 porque é o terceiro elemento.)
    }

    // mostra resultado da rodada
    console.log("\nResultado da Rodada");
    for (let i = 0; i < cardeais.length; i++) {
        console.log(cardeais[i] + ": " + votos[i] + " voto(s)");
    }

    // verifica se alguém ganhou
    let necessario = Math.ceil((2 / 3) * cardeais.length); // mínimo de votos(a fórmula é para deixar o número inteiro)
    let vencedor = -1;
    for (let i = 0; i < votos.length; i++) {
        if (votos[i] >= necessario) {
            vencedor = i;
        }
    }

    if (vencedor != -1) {
        console.log("\nO novo Papa é " + cardeais[vencedor] + " com " + votos[vencedor] + " votos!");
        eleito = true;
    } else {
        console.log("\nNenhum cardeal conseguiu 2/3 dos votos.");

        let opcao = "";
        while (opcao != "1" && opcao != "2") {
            opcao = entrada("Digite 1 para nova votação ou 2 para encerrar: ");
        }

        if (opcao == "2") {
            console.log("\nVotação encerrada sem Papa eleito.");
            break;
        }
    }
}
