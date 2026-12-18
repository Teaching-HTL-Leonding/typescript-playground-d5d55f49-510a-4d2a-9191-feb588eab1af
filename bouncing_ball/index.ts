function setup() {
  createCanvas(300, 200);
}

const circleDiameter = 50;

let circleCenterX = 0;
let circleCenterY: number = 0;
let directionX = 2;
let directionY = 2;

// Remember: The _draw_ method is called FOR EVERY FRAME
function draw() {
  background("gold");

  stroke("white");
  strokeWeight(3);
  fill("lime");
  circle(circleCenterX, height / 2, circleDiameter);

  fill("aqua");
  circle(width / 2, circleCenterY, circleDiameter);

  circleCenterX += directionX;
  circleCenterY += directionY;

  //                         +----------------------------- OR operator
  //                         |
  //                         v
  if (circleCenterX >= width || circleCenterX <= 0) {
    // Reverse sign of direction (positive -> right, negative -> left)
    directionX *= -1;
  }
  if (circleCenterY >= height || circleCenterY <= 0) {
    directionY *= -1;
  }
}
