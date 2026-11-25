class Inimigo{
    constructor(x, y, imagem){
        this.x = x;
        this.y = y;
        this.imagem = imagem;
    }
    show(){
        image(this.imagem, this.x, this.y, 100, 100);
    }
}