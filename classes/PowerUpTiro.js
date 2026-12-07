class PowerUpTiro extends PowerUp{
    #duracao;

    constructor(x, y, duracao = 600){
        super(x, y);
        this.#duracao = duracao;
    }
    show(){
        push();
        fill("gold");
        stroke("white");
        strokeWeight(3);
        circle(this.getPosX() + 20, this.getPosY() + 20, 40);
        noStroke();
        fill("white");
        circle(this.getPosX() + 10, this.getPosY() + 20, 7);
        circle(this.getPosX() + 20, this.getPosY() + 20, 7);
        circle(this.getPosX() + 30, this.getPosY() + 20, 7);
        pop();
    }
    aplicar(nave){
        nave.ativarTiroTriplo(this.#duracao);
    }

    getDuracao(){
        return this.#duracao;
    }
    setDuracao(duracao){
        this.#duracao = duracao;
    }
}
