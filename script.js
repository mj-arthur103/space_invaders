let player;
let inimigos = [];       // Vários inimigos na tela de uma vez
let balasInimigas = [];  // Balas que os inimigos atiram
let powerUps = [];       // Power ups caindo na tela
let imagemNave;
let imagemInimigo;
let estado = "abertura"; // Pode ser "abertura", "jogando" ou "gameover"
let pontos = 0;
let onda = 1;            // Quando mata todos os inimigos, vem uma onda nova com mais inimigos

// É "async" porque no p5 2.x as imagens são carregadas com await.
async function setup() {
    imagemNave = await loadImage("imagens/nave.png");
    imagemInimigo = await loadImage("imagens/inimigo1.png");

    createCanvas(1800, 800);
    document.querySelector("canvas").id = "board"; // Dá o id "board" ao canvas do p5, pra pegar o estilo do CSS
}

function draw() {
    clear();//Para tirar o rastro da nave

    if (estado == "abertura") {
        Tela.mostrarAbertura();
    }
    else if (estado == "jogando") {
        jogar();
    }
    else if (estado == "gameover") {
        Tela.mostrarGameOver(pontos, onda);
    }
}

function keyPressed() {
    if (key == 'Enter' && estado != "jogando") {
        iniciarJogo();
    }
}

// Começa (ou recomeça) o jogo do zero
function iniciarJogo() {
    player = new Nave(860, 700, imagemNave);
    balasInimigas = [];
    powerUps = [];
    pontos = 0;
    onda = 1;
    criarOnda();
    estado = "jogando";
}

function criarOnda() {
    let quantidade = min(4 + onda, 9); // A cada onda vem mais inimigos (no máximo 9 na fileira)
    let velocidade = min(4 + onda, 12); // E eles andam mais rápido

    inimigos = Inimigo.criarFileira(quantidade, 220, imagemInimigo, velocidade);

    // Inimigo especial: maior e com mais vida. Fica numa fileira acima dos outros
    let especial = new InimigoEspecial(100, 70, imagemInimigo, 3 + onda * 2);
    especial.setVelocidade(velocidade);
    inimigos.push(especial);
}

function jogar() {
    player.show();
    for (let inimigo of inimigos) {
        inimigo.show();
    }

    if (keyIsDown('a') || keyIsDown(LEFT_ARROW)) {
        player.move('a');
    }
    if (keyIsDown('d') || keyIsDown(RIGHT_ARROW)) {
        player.move('d');
    }
    if (keyIsDown('w') || keyIsDown(UP_ARROW)) {
        player.move('w');
    }
    if (keyIsDown('s') || keyIsDown(DOWN_ARROW)) {
        player.move('s');
    }
    Inimigo.moverGrupo(inimigos); // Todos os inimigos andam juntos

    if (keyIsDown(' ')) { // Barra de espaço
        player.atirar();
    }

    player.atualizarBalas(); // A nave move e desenha as próprias balas
    player.atualizarTempos();

    inimigosAtiram();
    atualizarBalasInimigas();
    atualizarPowerUps();
    testarTirosNosInimigos();
    testarColisaoComInimigos();

    Tela.mostrarHud(player, pontos, onda);

    if (inimigos.length == 0) {
        onda++;
        criarOnda();
    }

    if (!player.estaViva()) {
        estado = "gameover";
    }
}

// Cada inimigo tem uma chance pequena de atirar a cada frame
function inimigosAtiram() {
    for (let inimigo of inimigos) {
        if (random(1) < 0.004) {
            balasInimigas.push(inimigo.atirar());
        }
    }
}

// Move as balas dos inimigos e testa se alguma acertou a nave
function atualizarBalasInimigas() {
    for (let i = balasInimigas.length - 1; i >= 0; i--) {
        let bala = balasInimigas[i];
        bala.automove(6);
        bala.show();

        if (colidiuComNave(bala.getPosX() - 5, bala.getPosY() - 5, 10, 10)) {
            player.levarDano(bala.getDano());
            balasInimigas.splice(i, 1);
        }
        else if (bala.getPosY() > height) {
            balasInimigas.splice(i, 1);
        }
    }
}

// Move os power ups e testa se a nave pegou algum
function atualizarPowerUps() {
    for (let i = powerUps.length - 1; i >= 0; i--) {
        let powerUp = powerUps[i];
        powerUp.cair();
        powerUp.show();

        if (colidiuComNave(powerUp.getPosX(), powerUp.getPosY(), 40, 40)) {
            powerUp.aplicar(player);
            powerUps.splice(i, 1);
        }
        else if (powerUp.saiuDaTela()) {
            powerUps.splice(i, 1);
        }
    }
}

// Testa se as balas da nave acertaram algum inimigo
function testarTirosNosInimigos() {
    let balas = player.getBalas();
    for (let i = inimigos.length - 1; i >= 0; i--) {
        let inimigo = inimigos[i];
        for (let j = balas.length - 1; j >= 0; j--) {
            let acertou = Colisao.entreRetangulos(
                balas[j].getPosX() - 2.5, balas[j].getPosY() - 2.5, 5, 5,
                inimigo.getPosX(), inimigo.getPosY(), inimigo.getTamanho(), inimigo.getTamanho()
            );
            if (acertou) {
                balas.splice(j, 1); // A bala some
                if (inimigo.levarTiro()) {
                    pontos += inimigo.getPontos();
                    let powerUp = inimigo.soltarPowerUp();
                    if (powerUp != null) {
                        powerUps.push(powerUp);
                    }
                    inimigos.splice(i, 1);
                    break; // Esse inimigo já morreu, passa pro próximo
                }
            }
        }
    }
}

// Testa se algum inimigo encostou na nave
function testarColisaoComInimigos() {
    for (let i = inimigos.length - 1; i >= 0; i--) {
        let inimigo = inimigos[i];
        if (colidiuComNave(inimigo.getPosX(), inimigo.getPosY(), inimigo.getTamanho(), inimigo.getTamanho())) {
            player.levarDano(30); // Penalização: bater num inimigo tira bastante vida
            inimigos.splice(i, 1); // O inimigo é destruído na batida
        }
    }
}

// Testa se um retângulo encostou na nave.
// A caixa da nave é um pouco menor que a imagem, porque a imagem tem bordas vazias
function colidiuComNave(x, y, largura, altura) {
    return Colisao.entreRetangulos(player.getPosX() + 20, player.getPosY() + 10, 60, 70, x, y, largura, altura);
}
