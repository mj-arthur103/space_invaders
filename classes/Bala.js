class Bala {
    #xTiro;
    #yTiro;

    constructor(x, y){
        this.#xTiro = x;
        this.#yTiro = y;
    }
    show(){
        fill("white");
        circle(this.#xTiro, this.#yTiro, 5);
    }
    automove(speed){
        this.#yTiro = this.#yTiro - speed; // Diminui o y: a bala sobe
    }

    getPosX(){
        return this.#xTiro;
    }
    setPosX(x){
        this.#xTiro = x;
    }

    getPosY(){
        return this.#yTiro;
    }
    setPosY(y){
        this.#yTiro = y;
    }
}
