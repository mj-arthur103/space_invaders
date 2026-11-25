let player;
let imagemNave;

// É "async" porque no p5 2.x as imagens são carregadas com await.
async function setup() {
    imagemNave = await loadImage("imagens/nave.png");

    createCanvas(1800, 800); 
    document.querySelector("canvas").id = "board"; // Dá o id "board" ao canvas do p5, pra pegar o estilo do CSS

    player = new Nave(860, 700, imagemNave);
}

function draw() { 
    clear();//Para tirar o rastro da nave
    player.show();

    if (keyIsDown('a') || keyIsDown(LEFT_ARROW)) {
        player.move('a');
    }
    if (keyIsDown('d') || keyIsDown(RIGHT_ARROW)) {
        player.move('d');
    }
}
