function setup() {
    createCanvas(600, 600);
    background("black");

    stroke("yellow");
    strokeWeight(2);
    line(0, height / 3, width, height / 3);
    line(0, height * 2 / 3, width, height * 2 / 3);
    line(width / 3, 0, width / 3, height);
    line(width * 2 / 3, 0, width * 2 / 3, height);
}

function mouseClicked() {
    const isLeft: boolean = mouseX < width / 3;
    const isRight: boolean = mouseX > width * 2 / 3;

    const isTop: boolean = mouseY < height / 3;
    const isBottom: boolean = mouseY > height * 2 / 3;

    textSize(100);
    textAlign(CENTER, CENTER);
    if (isLeft) {
        if (isTop) {
            text("🎄", 0, 0, width / 3, height / 3);
        } else if (isBottom) {
            text("🎄", 0, height * 2 / 3, width / 3, height / 3);
        } else {
            text("🎄", 0, height / 3, width / 3, height / 3);
        }
    } else if (isRight) {
        if (isTop) {
            text("🎄", width * 2 / 3, 0, width / 3, height / 3);
        } else if (isBottom) {
            text("🎄", width * 2 / 3, height * 2 / 3, width / 3, height / 3);
        } else {
            text("🎄", width * 2 / 3, height / 3, width / 3, height / 3);
        }
    } else {
        if (isTop) {
            text("🎄", width / 3, 0, width / 3, height / 3);
        } else if (isBottom) {
            text("🎄", width / 3, height * 2 / 3, width / 3, height / 3);
        } else {
            text("🎄", width / 3, height / 3, width / 3, height / 3);
        }
    }
}