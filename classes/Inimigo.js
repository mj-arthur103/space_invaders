class Inimigo{
    #xInimigo;
    #yInimigo;
    #imagem;
    #velocidade;
    #xInicial;  // Posição para onde o inimigo volta
    #yInicial;
    #yLimite;   // Até onde o inimigo desce antes de voltar
    #tamanho;

    constructor(x, y, imagem, yLimite = 600, tamanho = 100){
        this.#xInimigo = x;
        this.#yInimigo = y;
        this.#imagem = imagem;
        this.#velocidade = 5;
        this.#xInicial = x;
        this.#yInicial = y;
        this.#yLimite = yLimite;
        this.#tamanho = tamanho;
    }
    show(){
        image(this.#imagem, this.#xInimigo, this.#yInimigo, this.#tamanho, this.#tamanho);
    }
    andar(){
        this.#xInimigo += this.#velocidade;
    }
    estaNaBorda(){
        return this.#xInimigo > width - this.#tamanho || this.#xInimigo < 0;
    }
    passouDoLimite(){
        return this.#yInimigo > this.#yLimite;
    }
    descer(){
        this.#velocidade = -this.#velocidade; // Inverte o lado que está andando
        this.#yInimigo += 20;
    }
    voltarAoInicio(){
        this.#xInimigo = this.#xInicial;
        this.#yInimigo = this.#yInicial;
        this.#velocidade = Math.abs(this.#velocidade); // Volta andando pra direita, como no começo
    }
    atirar(){
        // Cria uma bala saindo de baixo do inimigo
        return new BalaInimigo(this.#xInimigo + this.#tamanho / 2, this.#yInimigo + this.#tamanho, 10);
    }
    levarTiro(){
        return true;
    }
    getPontos(){
        return 10;
    }
    soltarPowerUp(){
        // chance de soltar um power up quando morre
        if (random(1) < 0.15){
            return PowerUp.sortear(this.#xInimigo + this.#tamanho / 2 - 20, this.#yInimigo);
        }
        return null;
    }

    static criarFileira(quantidade, y, imagem, velocidade){
        let fileira = [];
        for (let i = 0; i < quantidade; i++){
            let inimigo = new Inimigo(100 + i * 150, y, imagem);
            inimigo.setVelocidade(velocidade);
            fileira.push(inimigo);
        }
        return fileira;
    }

    static moverGrupo(inimigos){
        let bateuNaBorda = false;
        let chegouNoLimite = false;

        for (let inimigo of inimigos){
            inimigo.andar();
            if (inimigo.estaNaBorda()){
                bateuNaBorda = true;
            }
            if (inimigo.passouDoLimite()){
                chegouNoLimite = true;
            }
        }

        for (let inimigo of inimigos){
            if (chegouNoLimite){
                inimigo.voltarAoInicio();
            }
            else if (bateuNaBorda){
                inimigo.descer();
            }
        }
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

    getTamanho(){
        return this.#tamanho;
    }
    setTamanho(tamanho){
        this.#tamanho = tamanho;
    }
}
