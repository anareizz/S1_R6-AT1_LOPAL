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
    personagem.obra = prompt("Insira o nome da obra:");

    if (!personagem.obra || personagem.obra.trim() === "") {
        alert("Essa obra não é permitida!");
    } else {
        break;
    }
}


while (true) {
    personagem.tipo = prompt("Informe o tipo (filme, série ou jogo):");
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