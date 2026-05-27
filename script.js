let personagem = {};

while (true) {
    personagem.nome = prompt("Informe o nome do personagem:");

    if (!personagem.nome || personagem.nome.trim() === "") {
        alert("Nome incorreto!");
    } else {
        break;
    }
}

while (true) {
    personagem.obra = prompt("Informe o nome da obra:");

    if (!personagem.obra || personagem.obra.trim() === "") {
        alert("Obra não encontrada");
    } else {
        break;
    }
}

while (true) {
    personagem.tipo = prompt("Selecione o tipo da obra (filme, série ou jogo):");

    if (!personagem.tipo || personagem.tipo.trim() === "") {
        alert("Tipo não reconhecido!");
    } else {
        break;
    }
}

let mensagem = "=== PERSONAGEM ===\n\n";

mensagem += "Nome: " + personagem.nome + "\n";
mensagem += "Obra: " + personagem.obra + "\n";
mensagem += "Tipo: " + personagem.tipo + "\n\n";

mensagem += personagem.nome + " é um personagem da " +
personagem.tipo + " \"" + personagem.obra + "\".";

alert(mensagem);