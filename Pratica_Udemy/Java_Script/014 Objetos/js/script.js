// Arrays e objetos
// basicamentes listas e objetos
// arrays é considerado um objeto no JavaScript



// 5- Objetos

const person = {name: "Antoniel", age: 24, job: "Programador"};
console.log(person);
console.log(person.name);
console.log(person.name.length);

console.log(typeof person)


// Criando e deletando propriedades

const car = {engine: 2.0, brand: "VW", model: "Tiguan", km: 2000};

console.log(car);

car.portas = 4;

console.log(car);


delete car.km;

console.log(car);


