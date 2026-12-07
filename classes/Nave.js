class Nave{
    #xNave;
    #yNave;
    #balas = [];
    #barraDeVida;
    #recarga = 0;          // Tempo que falta pra poder atirar de novo
    #tempoTiroTriplo = 0;  // Tempo que falta do power up de tiro triplo
    #tempoDano = 0;        // Tempo que a nave fica vermelha depois de levar dano

    constructor(x, y, imagem){
        this.#xNave = x;
        this.#yNave = y;
        this.imagem = imagem;
        this.#barraDeVida = new BarraDeVida(100);
    }
    show(){
        if (this.#tempoDano > 0){
            tint(255, 80, 80); // Fica vermelha quando leva dano
        }
        image(this.imagem, this.#xNave, this.#yNave, 100, 100);
        noTint();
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
        // Não deixa a nave sair da tela
        this.#xNave = constrain(this.#xNave, 0, width - 100);
        this.#yNave = constrain(this.#yNave, 0, height - 100);
    }
    atirar(){
        if (this.#recarga > 0){
            return;
        }
        this.#balas.push(new Bala(this.#xNave + 50, this.#yNave));
        if (this.#tempoTiroTriplo > 0){
            this.#balas.push(new Bala(this.#xNave + 15, this.#yNave + 30));
            this.#balas.push(new Bala(this.#xNave + 85, this.#yNave + 30));
        }
        this.#recarga = 12;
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
    atualizarTempos(){
        if (this.#recarga > 0){
            this.#recarga--;
        }
        if (this.#tempoTiroTriplo > 0){
            this.#tempoTiroTriplo--;
        }
        if (this.#tempoDano > 0){
            this.#tempoDano--;
        }
    }
    levarDano(dano){
        this.#barraDeVida.remover(dano); // Tira vida da barra
        this.#tempoDano = 15;
    }
    curar(cura){
        this.#barraDeVida.adicionar(cura);
    }
    ativarTiroTriplo(duracao){
        this.#tempoTiroTriplo = duracao;
    }
    estaViva(){
        return !this.#barraDeVida.estaVazia();
    }

    getBarraDeVida(){
        return this.#barraDeVida;
    }
    setBarraDeVida(barraDeVida){
        this.#barraDeVida = barraDeVida;
    }

    getTempoTiroTriplo(){
        return this.#tempoTiroTriplo;
    }
    setTempoTiroTriplo(tempo){
        this.#tempoTiroTriplo = tempo;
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
