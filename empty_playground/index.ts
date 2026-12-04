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
let currentPlayer: string = "🎄";
let leftTop: string = "";
let centerTop: string = "";
let rightTop: string = "";
let leftMiddle: string = "";
let centerMiddle: string = "";
let rightMiddle: string = "";
let leftBottom: string = "";
let centerBottom: string = "";
let rightBottom: string = "";

function mouseClicked() {
    const isLeft: boolean = mouseX < width / 3;
    const isRight: boolean = mouseX > width * 2 / 3;

    const isTop: boolean = mouseY < height / 3;
    const isBottom: boolean = mouseY > height * 2 / 3;

    textSize(100);
    textAlign(CENTER, CENTER);
    if (isLeft) {
        if (isTop) {
            if (leftTop === "") {
                text(currentPlayer, 0, 0, width / 3, height / 3);
                leftTop = currentPlayer;
            }
        } else if (isBottom) {
            if (leftBottom === "") {
                text(currentPlayer, 0, height * 2 / 3, width / 3, height / 3);
                leftBottom = currentPlayer;
            }
        } else {
            if (leftMiddle === "") {
                text(currentPlayer, 0, height / 3, width / 3, height / 3);
                leftMiddle = currentPlayer;
            }
        }
    } else if (isRight) {
        if (isTop) {
            if (rightTop === "") {
                text(currentPlayer, width * 2 / 3, 0, width / 3, height / 3);
                rightTop = currentPlayer;
            }
        } else if (isBottom) {
            if (rightBottom === "") {
                text(currentPlayer, width * 2 / 3, height * 2 / 3, width / 3, height / 3);
                rightBottom = currentPlayer;
            }
        } else {
            if (rightMiddle === "") {
                text(currentPlayer, width * 2 / 3, height / 3, width / 3, height / 3);
                rightMiddle = currentPlayer;
            }
        }
    } else {
        if (isTop) {
            if (centerTop === "") {
                text(currentPlayer, width / 3, 0, width / 3, height / 3);
                centerTop = currentPlayer;
            }
        } else if (isBottom) {
            if (centerBottom === "") {
                text(currentPlayer, width / 3, height * 2 / 3, width / 3, height / 3);
                centerBottom = currentPlayer;
            }
        } else {
            if (centerMiddle === "") {
                text(currentPlayer, width / 3, height / 3, width / 3, height / 3);
                centerMiddle = currentPlayer;
            }
        }
    }
    if (currentPlayer === "🎄") {
        currentPlayer = "🎁";
    } else {
        currentPlayer = "🎄";
    }

}

