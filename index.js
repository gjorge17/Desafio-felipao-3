class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque = "";

        // Estrutura de decisão
        switch (this.tipo.toLowerCase()) {
            case 'mago':
                ataque = 'magia';
                break;
            case 'guerreiro':
                ataque = 'espada';
                break;
            case 'monge':
                ataque = 'artes marciais';
                break;
            case 'ninja':
                ataque = 'shuriken';
                break;
            default:
                ataque = 'um ataque desconhecido';
        }

        // Saída modificada para incluir o NOME
        console.log(`o ${this.tipo} ${this.nome} atacou usando ${ataque}`);
    }
}

// Instanciando os objetos
const heroi1 = new Heroi("Gandalf", 2000, "mago");
const heroi2 = new Heroi("Conan", 30, "guerreiro");
const heroi3 = new Heroi("Shaolin", 25, "monge");
const heroi4 = new Heroi("Naruto", 16, "ninja");

// Colocando em uma lista para usar laços de repetição
const herois = [heroi1, heroi2, heroi3, heroi4];

// Executando
for (let i = 0; i < herois.length; i++) {
    herois[i].atacar();
}
