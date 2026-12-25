// split


const frase = "O Rato roeu a roupa do rei de roma";

const arrayDaFrase = frase.split(" ");

console.log(arrayDaFrase);


arrayDaFrase.forEach((numero) => {
    console.log(`A Palavra é ${numero}`);
})

console.log("Poderia ser assim também\n\n\n\n");

for(i = 0; i < arrayDaFrase.length; i++){
    console.log(`A Palavra da posição ${i} é ${arrayDaFrase[i]}`);
}


// join une uma lista em uma string com base no separador das palavras que vão ser unidas 
console.log("\n\n\n\n")
const fraseDenovo = arrayDaFrase.join(" ");

console.log(fraseDenovo);

const itensParaComprar = ["Mouse", "Teclado", "Monitor"];

const fraseDeCompra = `\n\nPrecisamos comprar ${itensParaComprar.join(", ")}`

console.log(fraseDeCompra)