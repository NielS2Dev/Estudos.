// 1- Number

console.log(2);
console.log(typeof 5.14);
console.log(typeof -125);


// Especial números


console.log(typeof Infinity);

console.log(12 * "asd");        

console.log(typeof NaN);


/* Tipos de strings */
console.log("Um texto");
console.log('Mais um texto');
console.log(`Texto com crase`);


// Simbolos especiais com string

console.log("Testando quebra \n de linha");
console.log("Espaçamento de tab fazemos com \t assim");


// Concatenação
console.log("Oi," +  "tudo" + " bem!");

// interpolação / templates strings
// Cuidado que aqui ele já fez a conversão do 2 + 2 = 4 para String
console.log(`A Soma de 2 + 2 é: ${2 + 2}`);
console.log(`Podemos executar qualquer coisa aqui ${console.log("teste")}`);

// booleano
console.log(true);
console.log(false);
console.log("30 Ser maior que 10 é uma condição", 30 > 10);

/* Comparações
> e <
>= ou <=
= CUIDADO isso é uma atribuição
== igual
!= diferente
=== idêntico
 */

console.log(5 < 9);
console.log(5 < 5);
console.log(10 == 10);
console.log(10 == 9);
console.log(10 != 9);


console.log(5 <= 5);
