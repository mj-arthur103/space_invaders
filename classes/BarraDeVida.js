class BarraDeVida{
    #vidaAtual;
    #vidaMaxima;

    constructor(vidaMaxima){
        this.#vidaMaxima = vidaMaxima;
        this.#vidaAtual = vidaMaxima;
    }
    show(x, y, largura, altura){
        push();
        noStroke();

        fill("gray");
        rect(x, y, largura, altura);

        let proporcao = this.#vidaAtual / this.#vidaMaxima;
        if (proporcao > 0.5){
            fill("limegreen");
        }
        else if (proporcao > 0.25){
            fill("orange");
        }
        else {
            fill("red");
        }
        rect(x, y, largura * proporcao, altura);

        noFill();
        stroke("white");
        rect(x, y, largura, altura);
        pop();
    }
    remover(valor){
        this.#vidaAtual -= valor;
        if (this.#vidaAtual < 0){
            this.#vidaAtual = 0; // A vida não fica negativa
        }
    }
    adicionar(valor){
        this.#vidaAtual += valor;
        if (this.#vidaAtual > this.#vidaMaxima){
            this.#vidaAtual = this.#vidaMaxima; // A vida não passa do máximo
        }
    }
    estaVazia(){
        return this.#vidaAtual <= 0;
    }

    getVidaAtual(){
        return this.#vidaAtual;
    }
    setVidaAtual(vida){
        this.#vidaAtual = vida;
    }

    getVidaMaxima(){
        return this.#vidaMaxima;
    }
    setVidaMaxima(vida){
        this.#vidaMaxima = vida;
    }
}
