class Inimigo{
    constructor(x, y, imagem){
        this.x = x;
        this.y = y;
        this.imagem = imagem;
        this.velocidade = 5;
    }
    show(){
        image(this.imagem, this.x, this.y, 100, 100);
    }
    andar(){
        
        this.x += this.velocidade;
        if (this.x > 1700 || this.x < 0){
            this.velocidade = -this.velocidade;
        }
    }
}