// Estrutura de repetição

for(let g = 20; g > 10; g--){
    console.log(`O Valor de g é: ${g}`);

    if (g === 12){
        console.log("O g é 12!");
        console.log("STOP!");
        break;
    }
}




// PULANDO EXECUÇÃO DO LOOP COM CONTINUE


for(let s = 0; s < 10; s = s + 1){

    if(s % 2 === 0){
        console.log("Número par!");
        continue;
    }

    console.log(s);
}


