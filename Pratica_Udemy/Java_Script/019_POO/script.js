// 1- MÉTODOS

const animal = {
    // adicionei propriedades, e criei uma nova propriedade com um valor uma function com uma lógica mais complexa
    nome: "Bob",
    latir: function(){
        console.log("Au au");
    },
};

console.log(animal.nome);

// utilizei como fosse .acesasndo uma propriedade de um objeto porém com () das funções
animal.latir();

// quando eu quero acessar uma função detro do objeto isso é um método 


const pessoa = {
    nome: "Antoniel",

    getNome: function () {
        return this.nome;
    },

    setNome: function(novoNome) {
        this.nome = novoNome;
    },
};

console.log(pessoa.nome);

console.log(pessoa.getNome());

pessoa.setNome("Pedro");
console.log(pessoa.getNome());

// Prototype nos da a possibildiade s de heranças de objetos pais e herdam proprierdade e metodos aos filhos


const text = "asd";

console.log(Object.getPrototypeOf(text));

const bool = true;

const arr = [];

console.log(arr.length);
console.log(arr.indexOf(1));

console.log(Object.getPrototypeOf(bool));




