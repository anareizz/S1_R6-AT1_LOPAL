let produtos = [];

for (let i = 0; i < 5; i++) {
    let nome = prompt("Digite o nome do produto");

    let preco = Number(prompt("Valor do produto"));

    produtos[i] = {
        nomeProduto: nome,
        precoProduto: preco
    };
}

let maisCaro = produtos[0];
let maisBarato = produtos[0];

for (let i = 1; i < produtos.length; i++) {
    if (produtos[i].precoProduto > maisCaro.precoProduto) {
        maisCaro = produtos[i];
    }

    if (produtos[i].precoProduto < maisBarato.precoProduto) {
        maisBarato = produtos[i];
    }
}

let mensagem = "Maior preço:: " + maisCaro.nomeProduto + " - R$ " + maisCaro.precoProduto + "\n";
mensagem += "Menor preço: " + maisBarato.nomeProduto + " - R$ " + maisBarato.precoProduto;

alert(mensagem);