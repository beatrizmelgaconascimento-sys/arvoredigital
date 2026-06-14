let crescimento = 0;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(180, 230, 255);

  // chão
  fill(100, 200, 100);
  rect(0, height - 80, width, 80);

  // tronco
  fill(139, 69, 19);
  rect(width / 2 - 10, height - 80 - crescimento, 20, crescimento);

  // copa
  fill(34, 139, 34);
  if (crescimento > 10) {
    ellipse(
      width / 2,
      height - 80 - crescimento,
      crescimento * 1.2,
      crescimento * 1.2
    );
  }

  // texto
  fill(0);
  textSize(16);
  text("Clique para crescer 🌱", 10, 20);

  // mensagem final
  if (crescimento >= 300) {
    textSize(20);
    text("🌳 Sua planta virou uma árvore!", 40, 60);
  }
}

function mousePressed() {
  // trava o crescimento no máximo (evita bugs visuais)
  crescimento = min(crescimento + 10, 300);
}