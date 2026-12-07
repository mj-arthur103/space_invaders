class Colisao{
    // Testa se dois retângulos (x, y, largura, altura) estão se encostando
    static entreRetangulos(x1, y1, largura1, altura1, x2, y2, largura2, altura2){
        return x1 < x2 + largura2 &&
               x1 + largura1 > x2 &&
               y1 < y2 + altura2 &&
               y1 + altura1 > y2;
    }
}
