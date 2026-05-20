let numeros = [];
for (let i = 0; i < 5; i++) {
   let numero = prompt("Digite um número:");
    numeros[i] = Number(numero);

}

alert("Os número adicionados são:");

for (let i = 0; i < 5; i++) {
    alert(numeros[i]);

} 