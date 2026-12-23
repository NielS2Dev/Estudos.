// argumentos / parametros  opcionais

const multiplicacao = function (m, n){
    if (n === undefined) {
        return m * 2;
    } else {
        return m * n;
    }
};

console.log(multiplicacao(5));
console.log(multiplicacao(2, 30));


const greeting = (name) =>{
    if(!name){
        console.log("Olá sem nome.");
        return;
    }

    console.log(`Olá ${name}`);
}


greeting();
greeting("Antoniel gostosão");

console.log("Testando 2029");


// valor default
const customGreeting = (name, greet = "Olá") => {
    return `${greet}, ${name}`;
};

console.log(customGreeting("ANTONIEL"));

console.log(customGreeting("Niel", "Bom dia"));



const repeatText = (text, repeat = 2) => {
    let i = 0;

    for(i = 0; i < repeat; i++){
        console.log(`${text}, ${i}`);
    }
}


repeatText("Testando repetição");

repeatText("Repetição com vezes", 10);