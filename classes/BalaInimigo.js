class BalaInimigo extends Bala{
    #dano;

    constructor(x, y, dano = 10){
        super(x, y);
        this.#dano = dano;
    }
    show(){
        push();
        fill("red");
        noStroke();
        circle(this.getPosX(), this.getPosY(), 10);
        pop();
    }
    automove(speed){
        this.setPosY(this.getPosY() + speed);
    }

    getDano(){
        return this.#dano;
    }
    setDano(dano){
        this.#dano = dano;
    }
}
