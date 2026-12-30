
// repeat


const palavra = "Testando, ";

console.log(palavra.repeat(5));

// rest operator // rest paramentros
// parametros INFINITOS

const somaInfinita = (...args) => {
    let total = 0;

    for(let i = 0; i < args.length; i++){
        total += args[i];
    }

    return total;
}

console.log(somaInfinita(1, 2, 3));
console.log(somaInfinita(523, 3123, 12372138, 312312, 31278312, 12313, 12332));

// estrutura de repetição nova for e off

const somaInfinita2 = (...args) =>{
    let total = 0

    // cada numero vem da ondem basicamente isso esse argumentos cada numero é chamado de num
    for(num of args) {
        total+= num;
    }

    return total;
}


console.log(somaInfinita2(1, 2, 4, 6, 12, 20, 40));

// destructing em objetos

// crie um objeto chamado userDailts
const userDetails = {
    firstName: "Antoniel",
    lastName: "Silva",
    job: "Programador",
}

// const firstName = userDetails.firstName ;
// seria a forma original digamos assim mais usual

const {firstName, lastName, job} = userDetails
// criei variavies no meu codigo referentes as propriedades do objeto

console.log(firstName, lastName, job);


// renomear as variaveis

console.log(firstName)

const {firstName: primeiroNome} = userDetails;
console.log(firstName)

// Destructuring em arrays
// misturar listas em variaveis

const myList = ["Avião", "Submarino", "Carro"]

const [veiculoA, VeiculoB, VeiculoC] = myList;
console.log(veiculoA, VeiculoB, VeiculoC);


// conhecendo JSON JS considera ele uma String
// Ele é o dado principal a comunição de API e Front-END

// Criando um JSON

const myJson = '{"name": "Antoniel", "age": 31, "skills": ["PHP", "JavaScript", "Python"]}';

console.log(typeof myJson)


// transformar jason para objeto e objeto para JSON
// stringify e parse

const myObject = JSON.parse(myJson);

console.log(myJson)
console.log(myObject.name);
console.log(typeof myObject) 


const badJson = '{"name": Matheus, "age": 31}';

// Adiciona uma nova propriedade ao objeto
myObject.isOpenToWork = true;

console.log(myObject);


// Transforma o objeto atualizado de volta para string JSON
const myNewJson = JSON.stringify(myObject);


console.log(myNewJson)
console.log(typeof myNewJson) 



