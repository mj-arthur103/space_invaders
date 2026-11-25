class Bala {
    #x;
    #y;

    constructor(x, y){
        this.#x = x;
        this.#y = y;
    }
    show(){
        fill("white");
        circle(this.#x, this.#y, 5);
    }
    automove(speed){
        this.#x = this.#x - speed;
    }

    getPosX(){
        return this.#x;
    }
    setPosX(x){
        this.#x = x;
    }

    getPosY(){
        return this.#y;
    }
    setPosY(y){
        this.#y = y;
    }
}
