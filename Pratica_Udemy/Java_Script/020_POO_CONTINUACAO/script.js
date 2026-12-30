const myObject = {a: "b"};

console.log(Object.getPrototypeOf(myObject));


console.log(Object.getPrototypeOf(myObject) === Object.prototype);



// Criamos uma cadeia de prototypo que é o que o JavaScript faz pelo baixo dos panos

// Estou dizendo que myObject sera prototype desse carinha ali
const mySecondObject = Object.create(myObject);

console.log(mySecondObject);

console.log(mySecondObject.a);

console.log(Object.getPrototypeOf(mySecondObject) === myObject)


// Classes básicas

const cachorro = {
    raca: null,
    patas: 4
}

const pastorAlemao = Object.create(cachorro);

pastorAlemao.raca = "Pastor Alemão";

console.log(pastorAlemao);
console.log(pastorAlemao.patas);

const bulldog = Object.create(cachorro);
bulldog.raca = "Bulldog";

console.log(bulldog);

// construtoras quando é utilizado funções como uma classe

// simplificamos isso aqui 

/* 
const cachorro = {
    raca: null,
    patas: 4
}

const pastorAlemao = Object.create(cachorro);

pastorAlemao.raca = "Pastor Alemão";

 */


// função como classe - função contrtuora

function criarCachorro(nome, raca){
    const cachorro = Object.create({});
    // Adicionava as propriedades um objeto criado no vazio

    cachorro.nome = nome;
    cachorro.raca = raca;

    return cachorro;
}

const bob = criarCachorro("Bob", "Vira Lata");

console.log(bob);

const jack = criarCachorro("Jack", "Poodle");

console.log(jack);

console.log(Object.getPrototypeOf(jack));


// funções construtores as classe baseadas em funções com a nova palavra chave new inicia e instância novo objetos

// funções como classes
// aqui é um objeto sendo criado por meio de uma função!!!!

// criando o objeto de forma mais simplificado
function Cachorro(nome, raca){
    this.nome = nome
    this.raca = raca

}

const husky = new Cachorro("Ozzy", "Husky");

console.log(husky);


// classe de função com métodos para adiconar metodos antes da criação do objeto podemos acessaro prototype e cola-los lá

// metodos na função construtora

Cachorro.prototype.uivar = function() {
    console.log("AUUUUUU!");
}

console.log(Cachorro);
console.log(`Pulando ${Cachorro.prototype} `);

husky.uivar();

// Classes ES6
// Maneira de criar objetos agora
class CachorroClasse {
    constructor(nome, raca){
        this.nome = nome;
        this.raca = raca;
    }
}

const jeff = new Cachorro("Jeff", "Labrador");

console.log(jeff);

console.log(Object.getPrototypeOf(jeff));

// mais sobre classes
class Caminhao {
    constructor(eixos, cor){
        this.eixos = eixos;
        this.cor = cor;
    }
    
    descreverCaminhao(){
        console.log(`Este caminhão tem ${this.eixos} eixos e é da cor ${this.cor}`);
    }
}

const scania = new Caminhao(6, "Vermelho");

console.log(scania)

scania.descreverCaminhao();


// isso não pode, não pode atribuir valor direto na classe
// Caminhao.motor = 4;

Caminhao.prototype.motor = 4.0

const c3 = new Caminhao(6, "Azul");

console.log(c3.motor);

// 11 - Override

class Humano {
    constructor(nome, idade){
        this.nome = nome;
        this.idade = idade;
    }

}

const antoniel = new Humano("Antoniel", 26);

console.log(antoniel);

Humano.prototype.idade = "Não definida";

console.log(Humano.prototype.idade);

// Symbols em class é possível criar uma propriedade única e imutável e isso é util em algum dado que será repetido em todos objetodsi craidos a partir da classe 

class Aviao {
    constructor(marca, turbina){
        this.marca = marca;
        this.turbina = turbina;
    }
}

const asas = Symbol();
const pilotos = Symbol();

Aviao.prototype[asas] = 2;

Aviao.prototype[pilotos] = 3;

const boeing = new Aviao("Boeing", 10);

console.log(boeing);

console.log(boeing[asas]);


// getter e setters


class Post{
    constructor(titulo, descricao, tags){
        this.titulo = titulo;
        this.descricao = descricao;
        this.tags = tags;
    }

    get exibirTitulo(){
        return `Você está lendo ${this.titulo}`;
    }

    set adicionarTags(tags){
        const tagsArrays = tags.split(", ");
        this.tags = tagsArrays;
    }
}

const myPost = new Post("Algum post", "É UM post sobre programação");

console.log(myPost);

console.log(myPost.exibirTitulo);

myPost.adicionarTags = "programação, javascript, JS";

console.log(myPost)


// herança

class Mamifero{
    constructor(patas){
        this.patas = patas;
    }
}

class Lobo extends Mamifero{
    constructor(patas, nome){
        super(patas, patas);
        // estou enviando o valor aptas para alterar a propriedade patas na classe pai
        this.nome = nome;
    }
}

const shark = new Lobo(4, "shark");

console.log(shark);

// operador instanceof
// ele verifica o objeto é pai de outro para ter certeza de sua ancestralidade

// 15 - Instaceof

console.log(shark instanceof Lobo);

console.log(Lobo instanceof Mamifero);


// aqui estou verificando de objeto para class, sabemos que a class lobo herdou de mamifero
console.log(new Lobo(4, "teste") instanceof Mamifero);

console.log(new Post("a", "b") instanceof Cachorro);