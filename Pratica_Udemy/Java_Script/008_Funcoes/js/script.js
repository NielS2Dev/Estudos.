// Fazendo funções

function minhaFuncao(){
    console.log("Testando minha função");
}

minhaFuncao();


const minhaFuncaoEmVariavel = function (){
    console.log("Função dentro da variável");
}


minhaFuncaoEmVariavel();

function funcaoComParametro(txt){
    console.log(`Imprimindo: ${txt}`);
}


funcaoComParametro("Imprimindo qualquer coisa para eu enviar como fosse um txt");

funcaoComParametro("Outra função com o mesmo código com resultado diferentes.")