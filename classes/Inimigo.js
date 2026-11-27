class Inimigo{
    #xInimigo;
    #yInimigo;
    #imagem;
    #velocidade;
    #xInicial;  // Posição para onde o inimigo volta
    #yInicial;
    #yLimite;   // Até onde o inimigo desce antes de voltar

    constructor(x, y, imagem, yLimite = 600){
        this.#xInimigo = x;
        this.#yInimigo = y;
        this.#imagem = imagem;
        this.#velocidade = 5;
        this.#xInicial = x;
        this.#yInicial = y;
        this.#yLimite = yLimite;
    }
    show(){
        image(this.#imagem, this.#xInimigo, this.#yInimigo, 100, 100);
    }
    andar(){
        this.#xInimigo += this.#velocidade;
        if (this.#xInimigo > 1700 || this.#xInimigo < 0){
            this.#velocidade = -this.#velocidade;
            this.#yInimigo += 20;
        }
        // Chegou no limite: volta pra posição inicial
        if (this.#yInimigo > this.#yLimite){
            this.voltarAoInicio();
        }
    }
    voltarAoInicio(){
        this.#xInimigo = this.#xInicial;
        this.#yInimigo = this.#yInicial;
        this.#velocidade = Math.abs(this.#velocidade); // Volta andando pra direita, como no começo
    }

    getYLimite(){
        return this.#yLimite;
    }
    setYLimite(yLimite){
        this.#yLimite = yLimite;
    }

    getPosX(){
        return this.#xInimigo;
    }
    setPosX(x){
        this.#xInimigo = x;
    }

    getPosY(){
        return this.#yInimigo;
    }
    setPosY(y){
        this.#yInimigo = y;
    }

    getImagem(){
        return this.#imagem;
    }
    setImagem(imagem){
        this.#imagem = imagem;
    }

    getVelocidade(){
        return this.#velocidade;
    }
    setVelocidade(velocidade){
        this.#velocidade = velocidade;
    }
}
