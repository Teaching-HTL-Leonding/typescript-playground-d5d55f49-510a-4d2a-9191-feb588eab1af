function setup() {
    createCanvas(400, 200);
    background("black");
    noStroke();

    fill("orange");
    rect(0, 0, width / 2, height / 2);
    fill("green");
    rect(width / 2, 0, width / 2, height / 2);
    fill("blue");
    rect(0, height / 2, width / 2, height / 2);
    fill("red");
    rect(width / 2, height / 2, width / 2, height / 2);
    fill("black");
    rect(width / 4, height / 2 - height / 8, width / 2, height / 4);
}

let message: string;

function mouseClicked() {
    fill("black");
    rect(width / 4, height / 2 - height / 8, width / 2, height / 4);

    fill("white");
    textStyle(BOLD);
    textAlign(CENTER, CENTER);
    textSize(30);

    if (mouseY <= height / 2) {
        if (mouseX <= width / 2) {
            message = "Orange";
        } else {
            message = "Green";
        }
    } else {
        if (mouseX <= width / 2) {
            message = "Blue";
        } else {
            message = "Red";
        }
    }
    text(message, width / 2, height / 2);
}