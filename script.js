let personagens = {};

for (let i = 0; i < 3; i++) {
    let nome;

    while (true) {
        nome = prompt("Digite o nome do personagem[" + (i + 1) + "]:");

        if (nome.trim() == "") {
            alert("Nome inválido!");
        } else {
            break;
        }
    }

    let obra;

    while (true) {
        obra = prompt("Informe o nome do conteúdo (filme/série/jogo)[" + (i + 1) + "]:");

        if (obra.trim() == "") {
            alert("Conteúdo inválida!");
        } else {
            break;
        }
    }

    let tipo;

    while (true) {
        tipo = prompt("Defina o tipo da obra desejada (filme, série ou jogo)[" + (i + 1) + "]:");

        if (tipo.trim() == "") {
            alert("Tipo inválido!");
        } else {
            break;
        }
    }

    personagens[i] = {
        nomePersonagem: nome,
        obraPersonagem: obra,
        tipoPersonagem: tipo
    };
}

let mensagem = "=== PERSONAGENS ===\n\n";

for (let i = 0; i < 3; i++) {
    mensagem += "Personagem: " + personagens[i].nomePersonagem + "\n";
    mensagem += "Obra: " + personagens[i].obraPersonagem + "\n";
    mensagem += "Tipo: " + personagens[i].tipoPersonagem + "\n";
    mensagem += "---------------------\n";
}

alert(mensagem);