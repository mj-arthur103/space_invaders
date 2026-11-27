let player;
let inimigo;

// É "async" porque no p5 2.x as imagens são carregadas com await.
async function setup() {
    let imagemNave = await loadImage("imagens/nave.png");
    let imagemInimigo = await loadImage("imagens/inimigo1.png");

    createCanvas(1800, 800); 
    document.querySelector("canvas").id = "board"; // Dá o id "board" ao canvas do p5, pra pegar o estilo do CSS

    player = new Nave(860, 700, imagemNave);
    inimigo = new Inimigo(100, 100, imagemInimigo);
}

function draw() { 
    clear();//Para tirar o rastro da nave
    player.show();
    inimigo.show();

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
    inimigo.andar();

    if (key == ' ') { // Barra de espaço
        player.atirar();
    }

    player.atualizarBalas(); // A nave move e desenha as próprias balas
}


