// arrow function


const testeArrow = () => {
    console.log("Está é uma arrowFunction");
}


testeArrow();


const parOuImpar = (n) => {
    if (n % 2 === 0){
        console.log(`O Número ${n} é par`);
        return;
    }

    console.log(`O Número ${n} é impar`);
}

parOuImpar(5);
parOuImpar(10);
parOuImpar(8);
parOuImpar(9);