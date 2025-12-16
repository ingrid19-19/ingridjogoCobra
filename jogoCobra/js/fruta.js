class Alimento extends ObjetoJogo {

    image = [
        "\img\\grape.png",
        "\img\\banana.png",
        "\img\\apple.png",
        "\img\\orange.png",
    ];
    imagem;
    constructor(valor,...args){
        super(args);
        this.valor=valor;
        this.imagem = new Image();
        this.imagem.src = this.image[Math.floor(Math.random() * this.image.length)];
    };

    desenhar(){
        ctx.drawImage(this.imagem, this.x, this.y
                      , this.tamanho, this.tamanho);
    }
}
