class Inimigo{
    #xInimigo;
    #yInimigo;
    #imagem;
    #velocidade;

    constructor(x, y, imagem){
        this.#xInimigo = x;
        this.#yInimigo = y;
        this.#imagem = imagem;
        this.#velocidade = 5;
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
        if (this.#yInimigo > 1700 || this.#yInimigo < 0){
            
        }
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
