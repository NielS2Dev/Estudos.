// APrendendo closure

// Um closure acontece quando uma função "lembra" das variáveis do lugar onde ela foi criada, mesmo depois que esse lugar já terminou de executar.

// Pense nisso como uma mochila: toda vez que você cria uma função dentro de outra, a função interna carrega uma mochila com as variáveis que estavam ao redor dela naquele momento.

function someFunction() {
    let txt = 'Alguma coisa';

    function display(){
        console.log(txt);
    }

    display();
}

someFunction();

// vamos avançar um pouco MediaSessionsalvar os resultados ja executados
/* como se a função fosse uma variavel que salvasse um valor e modificar 
seu valor sacou */


const multiplicacaoClosure = (n) => {
    return (m) => {
        return n * m;
    }
}

const c1 = multiplicacaoClosure(5);
const c2 = multiplicacaoClosure(10);

console.log(c1);
console.log(c2);

console.log(c1(5));
console.log(c2(10));


// recursão

const untilTen = (n, m) => {
    if(n < 10){
        console.log("A Fu nção parou de executar:");
    } else {
        const x = n - m;

        console.log(x);

        untilTen(x, m);
    }
}

untilTen(100, 7);

function run(){
    console.log("Executando.");
    run();
    // isso é um programa infinito isso da problema
}


function factorial(x){
    if (x === 0){
        return 1;
    } else {
        return x * factorial( x - 1);
    }
}

const num = 6

const result = factorial(num);

console.log(`O Fatorial do número ${num} é ${result}`)
