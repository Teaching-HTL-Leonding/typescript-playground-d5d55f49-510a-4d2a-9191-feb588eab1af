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
let winner: string = "";

function mouseClicked() {
    if (winner) { return; }

    const isLeft: boolean = mouseX < width / 3;
    const isRight: boolean = mouseX > width * 2 / 3;

    const isTop: boolean = mouseY < height / 3;
    const isBottom: boolean = mouseY > height * 2 / 3;

    let somethingHasChanged: boolean = false;

    textSize(100);
    textAlign(CENTER, CENTER);
    if (isLeft) {
        if (isTop) {
            if (leftTop === "") {
                text(currentPlayer, 0, 0, width / 3, height / 3);
                leftTop = currentPlayer;
                somethingHasChanged = true;
            }
        } else if (isBottom) {
            if (leftBottom === "") {
                text(currentPlayer, 0, height * 2 / 3, width / 3, height / 3);
                leftBottom = currentPlayer;
                somethingHasChanged = true;
            }
        } else {
            if (leftMiddle === "") {
                text(currentPlayer, 0, height / 3, width / 3, height / 3);
                leftMiddle = currentPlayer;
                somethingHasChanged = true;
            }
        }
    } else if (isRight) {
        if (isTop) {
            if (rightTop === "") {
                text(currentPlayer, width * 2 / 3, 0, width / 3, height / 3);
                rightTop = currentPlayer;
                somethingHasChanged = true;
            }
        } else if (isBottom) {
            if (rightBottom === "") {
                text(currentPlayer, width * 2 / 3, height * 2 / 3, width / 3, height / 3);
                rightBottom = currentPlayer;
                somethingHasChanged = true;
            }
        } else {
            if (rightMiddle === "") {
                text(currentPlayer, width * 2 / 3, height / 3, width / 3, height / 3);
                rightMiddle = currentPlayer;
                somethingHasChanged = true;
            }
        }
    } else {
        if (isTop) {
            if (centerTop === "") {
                text(currentPlayer, width / 3, 0, width / 3, height / 3);
                centerTop = currentPlayer;
                somethingHasChanged = true;
            }
        } else if (isBottom) {
            if (centerBottom === "") {
                text(currentPlayer, width / 3, height * 2 / 3, width / 3, height / 3);
                centerBottom = currentPlayer;
                somethingHasChanged = true;
            }
        } else {
            if (centerMiddle === "") {
                text(currentPlayer, width / 3, height / 3, width / 3, height / 3);
                centerMiddle = currentPlayer;
                somethingHasChanged = true;
            }
        }
    }
    if (somethingHasChanged) {
        if (currentPlayer === "🎄") {
            currentPlayer = "🎁";
        } else {
            currentPlayer = "🎄";
        }
    }

    if (leftTop !== "" && leftTop === centerTop && leftTop === rightTop) {
        winner = leftTop;
    } else if (leftMiddle !== "" && leftMiddle === centerMiddle && leftMiddle === rightMiddle) {
        winner = leftMiddle;
    } else if (leftBottom !== "" && leftBottom === centerBottom && leftBottom === rightBottom) {
        winner = leftBottom;
    } else if (leftTop !== "" && leftTop === leftMiddle && leftTop === leftBottom) {
        winner = leftTop;
    } else if (centerTop !== "" && centerTop === centerMiddle && centerTop === centerBottom) {
        winner = centerTop;
    } else if (rightTop !== "" && rightTop === rightMiddle && rightTop === rightBottom) {
        winner = rightTop
    } else if (leftTop !== "" && leftTop === centerMiddle && leftTop === rightBottom) {
        winner = leftTop;
    } else if (leftBottom !== "" && leftBottom === centerMiddle && leftBottom === rightTop) {
        winner = leftBottom;
    }
    if (winner !== "") {
        console.log(`Winner: ${winner}`);
    }
}

