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


// 16 - Switch

const job = "Advogado";


switch(job){
    case "Programador":
        console.log("Você é um programador");
        break;
    case "Advogado":
        console.log("Você é um advogado");
        break;
    case "Engenheiro":
        console.log("Você é um engenheiro");
        break;
    default:
        console.log("Profissão não encontrada!");
}


// faltou os brakes

const l = 100;

switch(l){
    case 200:
        console.log("L é 200");
    case 100:
        console.log("L é 100!");
    case 10:
        console.log("L é 10!");
    default:
        console.log("L não foi encontrado");
}
