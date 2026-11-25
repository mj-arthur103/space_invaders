class Nave{
    #xNave;
    #yNave;
    constructor(x, y, imagem){
        this.#xNave = x;
        this.#yNave = y;
        this.imagem = imagem; // imagem já carregada com loadImage()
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
