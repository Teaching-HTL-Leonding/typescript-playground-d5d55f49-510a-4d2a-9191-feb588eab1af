function setup() {
  createCanvas(700, 500);
  centerX2 = width - diameter / 2;
  centerY2 = height - diameter / 2;
}

const diameter: number = 70;

let centerX: number = diameter / 2;
let centerY: number = diameter / 2;
let centerX2: number = 0;
let centerY2: number = 0;
let directionX: number = 3;
let directionY: number = 3;
let directionX2: number = -3;
let directionY2: number = -3;

function draw() {
  background("gold");
  fill("aqua");
  stroke("white");
  strokeWeight(3);
  circle(centerX, centerY, diameter);
  fill("lightgreen");
  circle(centerX2, centerY2, diameter);

  centerX += directionX;
  centerY += directionY;

  centerX2 += directionX2;
  centerY2 += directionY2;

  if (centerX >= width - diameter / 2 || centerX <= 0 + diameter / 2) {
    directionX *= -1;
  }
  if (centerY >= height - diameter / 2 || centerY <= 0 + diameter / 2) {
    directionY *= -1;
  }
  if (centerX2 >= width - diameter / 2 || centerX2 <= 0 + diameter / 2) {
    directionX2 *= -1;
  }
  if (centerY2 >= height - diameter / 2 || centerY2 <= 0 + diameter / 2) {
    directionY2 *= -1;
  }
}
