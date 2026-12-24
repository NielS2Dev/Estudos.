// Arrays e objetos
// basicamentes listas e objetos

// arrays é considerado um objeto no JavaScript


// arrays sao utilizados como lista de itens
// objetos sao utilizados para descrever um item
const lista = [1, 2, 3, 4, 5];

console.log(lista);
console.log(typeof lista);

const itens = ["Antoniel", true, 2, 4.50, []];
console.log(itens);


// 2 Mais sobre arrays
const arr = ["a", "b", "c", "d", "e"];
console.log(arr[0]);
console.log(arr[1]);
console.log(arr[9]);


// 3 - Propriedades


const numbers = [5, 3, 4];
console.log(numbers.length);
console.log(numbers["length"]);

const myName = "Antoniel";

console.log(`Quantidade de caracteres no meu nome é ${myName.length}`);


// 4- Metodos -- São como funções dentro dos objetos

const otherNumbers = [1, 2, 3];

const allNumbers = numbers.concat(otherNumbers);


console.log(`Tudo concatenados ${allNumbers}`);


console.log(itens[0].toUpperCase());


console.log(typeof itens[0].toUpperCase);
// É Uma função dentro do meu ojbeto mas o nome técnico é método

console.log(itens[0].indexOf("i"));


// 5- Objetos

const person = {name: "Antoniel", age: 24, job: "Programador"};
console.log(person);


