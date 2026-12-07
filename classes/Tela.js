// Só tem métodos estáticos: é chamado direto pela classe, tipo Tela.mostrarAbertura()
class Tela{
    static mostrarAbertura(){
        push();
        noStroke();
        fill(0, 0, 0, 160); // Escurece o fundo
        rect(0, 0, width, height);

        textAlign(CENTER, CENTER);
        fill("white");
        textStyle(BOLD);
        textSize(90);
        text("SPACE INVADERS", width / 2, 170);

        textStyle(NORMAL);
        textSize(28);
        text("Mover: A W S D ou setas        Atirar: ESPAÇO", width / 2, 300);
        text("Destrua os inimigos e não deixe eles nem as balas deles encostarem em você!", width / 2, 350);
        fill(255, 90, 90);
        text("O inimigo vermelho é especial: é maior e aguenta vários tiros", width / 2, 400);

        // Legenda dos power ups
        new PowerUpVida(width / 2 - 330, 455).show();
        new PowerUpTiro(width / 2 + 70, 455).show();
        fill("white");
        textAlign(LEFT, CENTER);
        text("Recupera vida", width / 2 - 275, 475);
        text("Tiro triplo", width / 2 + 125, 475);

        // Texto piscando
        if (frameCount % 60 < 40){
            textAlign(CENTER, CENTER);
            fill("gold");
            textSize(40);
            text("Aperte ENTER para começar", width / 2, 620);
        }
        pop();
    }

    // Informações que ficam na tela durante o jogo
    static mostrarHud(nave, pontos, onda){
        push();
        noStroke();
        fill("white");
        textSize(20);
        textAlign(LEFT, CENTER);
        text("VIDA", 20, 30);
        nave.getBarraDeVida().show(75, 18, 300, 24);
        text(nave.getBarraDeVida().getVidaAtual() + " / " + nave.getBarraDeVida().getVidaMaxima(), 390, 30);

        textAlign(RIGHT, CENTER);
        text("Pontos: " + pontos + "     Onda: " + onda, width - 20, 30);

        // Mostra quanto tempo ainda falta do tiro triplo
        if (nave.getTempoTiroTriplo() > 0){
            textAlign(CENTER, CENTER);
            fill("gold");
            text("TIRO TRIPLO: " + ceil(nave.getTempoTiroTriplo() / 60) + "s", width / 2, 30);
        }
        pop();
    }

    static mostrarGameOver(pontos, onda){
        push();
        noStroke();
        fill(0, 0, 0, 180);
        rect(0, 0, width, height);

        textAlign(CENTER, CENTER);
        fill("red");
        textStyle(BOLD);
        textSize(110);
        text("GAME OVER", width / 2, 250);

        textStyle(NORMAL);
        fill("white");
        textSize(36);
        text("Pontos: " + pontos, width / 2, 400);
        text("Você chegou até a onda " + onda, width / 2, 450);

        if (frameCount % 60 < 40){
            fill("gold");
            text("Aperte ENTER para jogar de novo", width / 2, 600);
        }
        pop();
    }
}
