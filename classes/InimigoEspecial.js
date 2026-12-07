class InimigoEspecial extends Inimigo{
    #barraDeVida; 

    constructor(x, y, imagem, vida = 5){
        super(x, y, imagem, 600, 130);
        this.#barraDeVida = new BarraDeVida(vida);
    }
    show(){
        tint(255, 60, 60);
        super.show();
        noTint();
        this.#barraDeVida.show(this.getPosX(), this.getPosY() - 15, this.getTamanho(), 10);
    }
    levarTiro(){
        this.#barraDeVida.remover(1);
        return this.#barraDeVida.estaVazia();
    }
    atirar(){
        return new BalaInimigo(this.getPosX() + this.getTamanho() / 2, this.getPosY() + this.getTamanho(), 20);
    }
    getPontos(){
        return 50;
    }
    soltarPowerUp(){
        return PowerUp.sortear(this.getPosX() + this.getTamanho() / 2 - 20, this.getPosY());
    }

    getBarraDeVida(){
        return this.#barraDeVida;
    }
    setBarraDeVida(barraDeVida){
        this.#barraDeVida = barraDeVida;
    }
}
