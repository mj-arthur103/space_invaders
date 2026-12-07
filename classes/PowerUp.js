// Classe pai dos power ups. Eles caem do inimigo morto e a nave pega encostando neles
class PowerUp{
    #xPowerUp;
    #yPowerUp;
    #velocidade;

    constructor(x, y){
        this.#xPowerUp = x;
        this.#yPowerUp = y;
        this.#velocidade = 2;
    }
    show(){
        push();
        fill("white");
        circle(this.#xPowerUp + 20, this.#yPowerUp + 20, 40);
        pop();
    }
    cair(){
        this.#yPowerUp += this.#velocidade; // O power up vai descendo devagar
    }
    aplicar(nave){
    }
    saiuDaTela(){
        return this.#yPowerUp > height;
    }

    static sortear(x, y){
        if (random(1) < 0.5){
            return new PowerUpVida(x, y);
        }
        return new PowerUpTiro(x, y);
    }

    getPosX(){
        return this.#xPowerUp;
    }
    setPosX(x){
        this.#xPowerUp = x;
    }

    getPosY(){
        return this.#yPowerUp;
    }
    setPosY(y){
        this.#yPowerUp = y;
    }

    getVelocidade(){
        return this.#velocidade;
    }
    setVelocidade(velocidade){
        this.#velocidade = velocidade;
    }
}
