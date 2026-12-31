// tratamento de dados

function checkNumber(n) {
    const result = Number(n);

    if(Number.isNaN(result)){
        console.log("Valor incorreto!");
        return;
    }

    console.log("Valor correto!");
    return result;
}

checkNumber(5);
checkNumber("10");
checkNumber({});
checkNumber("Teste");


// Exceptions
let x = 10;


/* 
if(x != 11){
    throw new Error("O Valor de x não pode ser diferente de 11!");
}
 */


// Try catch
// muito utilizado para fazer debugger e teste do nosso software
try{
    const soma = x + y;
} catch(error){
    console.log(`Erro no programa ${error}`);
}

// Finnaly é uma instrução que também ainda participa do Try catch ele vai depois do bloco try catch ele vai ser executada independende de ocorrer erro ou não, tipo ali no switch que o default sempre executa

try{
    const value = checkNumber("asd");

    if(!value){
        throw new Error("Valores inválidos!");
    }
} catch (error){
    console.log(`Opa, aconteceu um problema ${error}`);
} finally{
    console.log("Ainda assim, o código foi executado!")
}


// Assertions são quando os tratamentos de valores passados pelo usuário, geram um erro.

function checkArray(arr){
    if(arr.length === 0){
        throw new error("O Array precisa ter elementos!");
    } else {
        console.log(`O Array tem ${arr.length} elementos`);
    }
}

// checkArray([]);

checkArray([1, 2, 3]);