let canvas = document.getElementById('canvas');
let ctx = canvas.getContext('2d');

let larguraCanvas = 300;
let alturaCanvas = 300;

let larguraImg = 50;
let alturaImg = 50;

let img = new Image();
img.src = 'ball.jpg'; // Coloque sua imagem na mesma pasta do projeto

// Posição inicial centralizada no canvas (300 / 2 = 150)
let xCentro = larguraCanvas / 2;
let yCentro = alturaCanvas / 2;

document.addEventListener('mousemove', function (evento) {
    let rect = canvas.getBoundingClientRect();
    let xMouse = evento.clientX - rect.left;
    let yMouse = evento.clientY - rect.top;

    let metadeLargura = larguraImg / 2;
    let metadeAltura = alturaImg / 2;

    // Limita o centro para que a imagem inteira permaneça visível dentro de 300x300
    if (xMouse < metadeLargura) {
        xMouse = metadeLargura;
    }
    if (xMouse > larguraCanvas - metadeLargura) {
        xMouse = larguraCanvas - metadeLargura;
    }

    if (yMouse < metadeAltura) {
        yMouse = metadeAltura;
    }
    if (yMouse > alturaCanvas - metadeAltura) {
        yMouse = alturaCanvas - metadeAltura;
    }

    xCentro = xMouse;
    yCentro = yMouse;
});

function animacao() {
    ctx.clearRect(0, 0, larguraCanvas, alturaCanvas);

    // Subtrai metade da largura e altura para que o ponteiro fique no centro da imagem
    let posX = xCentro - (larguraImg / 2);
    let posY = yCentro - (alturaImg / 2);

    ctx.beginPath();
    ctx.drawImage(img, posX, posY, larguraImg, alturaImg);
    ctx.closePath();

    requestAnimationFrame(animacao);
}

animacao();