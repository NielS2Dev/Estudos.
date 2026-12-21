// Estrutura de repetição

let p = 0;

while(p < 5){
    console.log(`Repetindo ${p}`);
    p+= 1;
}


// loop infinito


/* let x = 10;

while(x > 5){
    console.log(`Imprimindo ${x}`);
} 
 */

let o = 10;

do  {
    console.log(`Valor de o: ${o}`);
    o--;
} while ( o > 1);


// 12 

for(let t = 0; t < 10; t++){
    console.log("Repetindo algo...");
}

let r = 10;

for(r; r > 0; r = r - 1){
    console.log(`O ${r} está diminuindo:   `);
}

let u = 0;

for(u; u < 10; u++){
    if(u * 2 > 10){
        console.log(`Maior que 10! ${u}`);
    } else{
        if(u / 2 === 0){
            console.log("deu 0");
        }
    }
}