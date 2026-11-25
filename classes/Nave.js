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
        this.#xNave--;
        }
        if (sentido == 'd'){
        this.#xNave++;
        }
    }
    
    getPosX(){
        return this.#xNave; 
    }
    setPosX(){
        this.#xNave = x;
    }
    
    getPosY(){
        return this.#yNave;
    } 
    setPosY(){
        this.#yNave = y;
    }
}
