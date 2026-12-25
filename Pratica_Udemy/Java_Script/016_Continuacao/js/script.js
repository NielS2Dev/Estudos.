// Arrays e objetos
// basicamentes listas e objetos
// arrays é considerado um objeto no JavaScript
// 5- Objetos



// shift remove o primeiro elemento e unshift adiciona oitens ao inicio do array

// shift e unshift

const letters = ["a", "b", "c", "d"];

const letter = letters.shift();

console.log(letter);

console.log(letters);

letters.unshift("p", "j", "m", "n");
letters.unshift("w");

console.log(letters);

// indexOf encontrar o indice
// lastindexof utiliza quando há repetições


const myElements = ["morango", "banana", "uva", "pera", "abacata", "manga", "abacaxi", "uva"];

console.log(myElements.indexOf("uva"));

console.log(myElements[2]);;
console.log(myElements[myElements.indexOf("uva")]);

console.log(myElements.lastIndexOf("uva"));

// quando não há o valor no nosso array
console.log(myElements.indexOf("mamao")); 


// slice para estrair um array menor em um array maior

const testeSlice = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];

const subArray = testeSlice.slice(2, 4);

console.log(testeSlice);
console.log(subArray);


// pegar todos elementos apartir do indice 2
const subArray2 = testeSlice.slice(2);

// metodo forEach ele pecorre cada elementos de um array é algum mais mordeno usando em bibliotecas

const nums = [1, 2, 3, 4, 5, 6];

nums.forEach((numero) => {
    console.log(`O Número é ${numero}`)
});

const posts = [
    { title: "Primeiro post", categoria: "PHP" },
    { title: "Segundo post", categoria: "Python" },
    { title: "Terceiro post", categoria: "JavaScript"},
];

posts.forEach((post) => {
    console.log(`Exibindo posts: ${post.title}, da categoria: ${post.categoria}`)
});

const marcas = ["VW", "BMW", "VOLTO", "FIAT"];


// includes serve para retornar um booleano
console.log(marcas.includes("FIAT"));
console.log(marcas.includes("KIA"));

if (marcas.includes("BMW")){
    console.log("Há carros da marca BMW!");
}



// 17 - Arrayreverse

const reverseTest = [1, 2, 3, 4, 5];

reverseTest.reverse();

console.log(reverseTest);


// trim

const trimTest = "      testando    ";


console.log(trimTest);
console.log(trimTest.trim());

console.log(trimTest.length);
console.log(trimTest.trim().length);

// padstart


const testePadStart = "1";


// a string vai ter 4 digito e preencher oq falta de 0
const newNumber = testePadStart.padStart(4, "0");

console.log(testePadStart);
console.log(newNumber)


const testePadEnd = newNumber.padEnd(10, "0");
console.log(testePadEnd);

