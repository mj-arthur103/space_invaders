// Herança: power up que recupera a vida da nave
class PowerUpVida extends PowerUp{
    #cura;

    constructor(x, y, cura = 30){
        super(x, y);
        this.#cura = cura;
    }
    show(){
        push();
        fill("limegreen");
        stroke("white");
        strokeWeight(3);
        circle(this.getPosX() + 20, this.getPosY() + 20, 40);
        noStroke();
        fill("white");
        rect(this.getPosX() + 16, this.getPosY() + 8, 8, 24);
        rect(this.getPosX() + 8, this.getPosY() + 16, 24, 8);
        pop();
    }
    aplicar(nave){
        nave.curar(this.#cura);
    }

    getCura(){
        return this.#cura;
    }
    setCura(cura){
        this.#cura = cura;
    }
}
