const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');
const objeto1 = {
    x: 50,
    y: canvas.height / 2,
    width: 50,
    height: 50,
    color: 'red',
    speed: 2
};
const objeto2 = {
    x: 200,
    y: canvas.height / 2,
    width: 50,
    height: 50,
    color: 'blue',
    speed: 1
};
function drawObjeto(objeto) {
    ctx.beginPath();
    ctx.rect(objeto.x, objeto.y, objeto.width, objeto.height);
    ctx.fillStyle = objeto.color;
    ctx.fill();
    ctx.closePath();
}
function updateCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    objeto1.x += objeto1.speed;
    objeto2.x += objeto2.speed;

    drawObjeto(objeto1);
    drawObjeto(objeto2);

    requestAnimationFrame(updateCanvas);
}
updateCanvas();
