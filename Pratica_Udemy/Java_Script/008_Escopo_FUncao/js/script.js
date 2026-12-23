// Escopo da função


let y = 10;

function testandoEscopo(){
    let y = 20;
    console.log(`y dentro da função é: ${y}`);
}

console.log(`Y fora da função é: ${y}`);


y = 15;

testandoEscopo();

console.log(`Y fora da função é: ${y}`);


testandoEscopo();


