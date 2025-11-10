const frases = [
    'Não importa o que aconteceu ontem; hoje é um novo dia, cheio de possibilidades e esperanças',
    "A força não vem do corpo, mas da vontade. Então, levante-se e conquiste",
    "O sucesso é a soma de pequenos esforços repetidos dia após dia",
    "Cada dia é uma nova oportunidade para ser a melhor versão de si mesmo. Comece com uma mentalidade positiva e brilhe",
    "Seja como uma galinha, feliz e livre", 
    "Se você é ruim, seja bom",
    "Se motive pois isso é uma frase motivacional"
]

const frase = document.querySelector('#frase');
const botao = document.querySelector('#botao')

function gerarFrases(){
    const indiceAle = Math.floor(Math.random() * frases.length);
    frase.innerText = frases[indiceAle];
}

botao.addEventListener('click',gerarFrases);