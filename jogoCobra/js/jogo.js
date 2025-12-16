let primeiroClique;

const alimentos = [
    { id: 1, img: "\img\\apple.png",  pts: 1 },
    { id: 2, img: "\img\\banana.png", pts: 3 },
    { id: 3, img: "\img\\orange.png", pts: 5 },
    { id: 4, img: "\img\\grape.png",  pts: 7 }
];

function selecionarItemAleatorio(array) {
    const indiceAleatorio = Math.random();
    const numeroMultiplicado = indiceAleatorio * array.length;
    const indiceInteiro = Math.floor(numeroMultiplicado);
    return array[indiceInteiro];
}

const pontosAleatorios = selecionarItemAleatorio(alimentos);
//console.log(pontosAleatorios.pts);

function iniciarJogo(){
    const telaInicial = document.getElementsByClassName('divCobra')[0];
    telaInicial.classList.add("telaInvisivel");    
    const telaJogo = document.getElementById('divJogo');
    telaJogo.classList.remove("blur-fundo"); 
    cobra.vida=3;
    placar.nomeJogo="Snake Game",
    placar.pontuacao = 0;
    cobra.cor="black";
    cobra.velocidade= 1;
    trilha.tocar("jogandoJogo")
    jogar();
    primeiroClique=true;
   
}

function jogar(){
    placar.desenhar();
    tela.desenhar();
    cobra.desenhar();
    cobra.mover();
    alimento.desenhar();

    if (alimento.teveColisao(cobra)){
        placar.pontuacao+=pontosAleatorios.pts;
        cobra.crescer();
        cobra.velocidade++;
        trilha.tocar("cobraComeu")
        alimento = new Alimento(pontosAleatorios.pts);
    }

    if(placar.pontuacao > 50){
        trilha.jogandoJogo.pause();
        trilha.jogandoJogo.currentTime=0;
        trilha.tocar("fimJogo");
        placar.nomeJogo = "Fim - Pontuação Máxima";
        placar.desenhar();
        const telaInicial = document.getElementsByClassName('divCobra')[0];
        telaInicial.classList.remove("telaInvisivel");  
        telaJogo.classList.add("blur-fundo");
    }

    if (cobra.vida > 0){
        requestAnimationFrame(jogar);
    }
    else
    {
        trilha.jogandoJogo.pause();
        trilha.jogandoJogo.currentTime=0;
        trilha.tocar("fimJogo");
        placar.pontuacao = 0;
        const telaInicial = document.getElementsByClassName('divCobra')[0];
        telaInicial.classList.remove("telaInvisivel");  
        const telaJogo = document.getElementById('divJogo');
        telaJogo.classList.add("blur-fundo"); 
    }
}

let trilha = new TrilhaSonora();
let alimento = new Alimento(pontosAleatorios.pts);
placar.desenhar();
tela.desenhar();

document.addEventListener("keydown",(evento) =>{  
    if ((evento.key== "8") && (cobra.direcao=="direita"  || cobra.direcao=="esquerda"))   cobra.direcao="cima";      
    if ((evento.key== "6") && (cobra.direcao=="cima"  || cobra.direcao=="baixo"))         cobra.direcao="direita";
    if ((evento.key== "2") && (cobra.direcao=="direita"  || cobra.direcao=="esquerda"))   cobra.direcao="baixo";
    if ((evento.key== "4") && (cobra.direcao=="cima"  || cobra.direcao=="baixo"))         cobra.direcao="esquerda";
})

document.addEventListener("click",(evento) =>{  
    if ((cobra.direcao=="direita"  || cobra.direcao=="esquerda") && (!primeiroClique)) {
        if (evento.clientY < cobra.y[0])  
           cobra.direcao="cima";
        else 
           cobra.direcao="baixo";
    }
    else{
        if (evento.clientX < cobra.x[0])  
            cobra.direcao="esquerda";
        else 
            cobra.direcao="direita";
    }
    primeiroClique=false;
})

