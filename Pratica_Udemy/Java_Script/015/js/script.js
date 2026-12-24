// Arrays e objetos
// basicamentes listas e objetos
// arrays é considerado um objeto no JavaScript
// 5- Objetos

const obj = {a: "teste", b: true,};

console.log(obj instanceof Object);

const obj2 = {c: []};

console.log("Pulando para próxima:");


// (x, y) x é oq quero que pegue as propriedades e o y é de quem eu vou pegar os objetos
Object.assign(obj2, obj);

console.log(obj2)

// conhecendo melhor os objetos


const car = {engine: 2.0, brand: "VW", model: "Tiguan", km: 2000};

console.log(Object.keys(obj));
console.log(Object.keys(obj2));
console.log(Object.keys(car));
console.log(Object.values(car));
console.log(Object.entries(car));


// mutação

const a = {
    name: "Antoniel",
};


// isso não cria um objeto novo apenas faz uma referência
const b = a;

console.log(a);
console.log(b);

console.log(a === b);

a.age = 31;

console.log(a);
console.log(b);

delete b.age;

console.log(a);
console.log(b);

const users = ["antoniel", "pedro", "silene", "antonio"];

for (let i = 0; i < users.length; i++){
    console.log(`Listando os usuários ${users[i]}`);
}


// push e pop em que o push adiciona o valor no fim do array e o pop temos a remoção do fim do array


const letras = ["a", "b", "c", "d"];

letras.push("e");

console.log(letras);

console.log(letras.length)

letras.pop();

console.log(letras);

const itemRemovido = letras.pop();

console.log(itemRemovido);

console.log(letras);

letras.push("z", "w", "y", "ç", "L");

console.log(letras);



