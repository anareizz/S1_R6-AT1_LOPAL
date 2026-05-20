let produtos = [];
let soma = 0;

for (let i = 0; i < 5; i++) {
    let nome;

    while (true) {
        nome = prompt("Insira o nome do produto [" + (i + 1) + "]:");

        if (!nome || nome.trim() == "") {
            alert("Nome não reconhecido");
        } else {
            break;
        }
    }

    let preco;

    while (true) {
        preco = Number(prompt("Digite o preço do produto [" + (i + 1) + "]:"));

        if (isNaN(preco) || preco <= 0) {
            alert("O preço digitado não é válido");
        } else {
            break;
        }
    }

    produtos[i] = {
        nomeProduto: nome,
        precoProduto: preco
    };

    soma += preco;
}

let mensagem = "=== PRODUTOS ===\n\n";

for (let i = 0; i < produtos.length; i++) {
    mensagem += "Produto: " + produtos[i].nomeProduto + "\n";
    mensagem += "Preço: R$ " + produtos[i].precoProduto.toFixed(2) + "\n";
    mensagem += "-------------------\n";
}

mensagem += "\nTOTAL DA COMPRA: R$ " + soma.toFixed(2);

alert(mensagem);