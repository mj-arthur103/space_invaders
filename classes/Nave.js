class Nave{
    #xNave;
    #yNave;
    #balas = [];
    constructor(x, y, imagem){
        this.#xNave = x;
        this.#yNave = y;
        this.imagem = imagem;
    }
    show(){
        image(this.imagem, this.#xNave, this.#yNave, 100, 100);
    }
     
    move(sentido){
        if (sentido == 'a'){
            this.#xNave -= 5.67;
        }
        if (sentido == 'd'){
            this.#xNave += 5.67;
        }
        if (sentido == 'w'){
            this.#yNave -= 5.67;
        }
        if (sentido == 's'){
            this.#yNave += 5.67;
        }
    }
    atirar(){
        this.#balas.push(new Bala(this.#xNave + 50, this.#yNave));
    }
    atualizarBalas(){
        for (let i = this.#balas.length - 1; i >= 0; i--) {
            this.#balas[i].automove(10);
            this.#balas[i].show();

            if (this.#balas[i].getPosY() < 0) {
                this.#balas.splice(i, 1);
            }
        }
    }

    getBalas(){
        return this.#balas;
    }
    setBalas(balas){
        this.#balas = balas;
    }

    getPosX(){
        return this.#xNave; 
    }
    setPosX(x){
        this.#xNave = x;
    }
    
    getPosY(){
        return this.#yNave;
    } 
    setPosY(y){
        this.#yNave = y;
    }
}
