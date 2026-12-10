let player: number = 0;
let guesser: number = 0;
let numberSet: boolean = false;
let winner: string = "";
let tries: number = 5;

function setup() {
    createCanvas(600, 400);
    noStroke();
    drawBoard();
    showText("Enter your number!");
}

function mouseClicked() {

    if (mouseX < 0 || mouseX >= width || height < 0 || height >= height * 2 / 3) { return; }
    if (winner || tries === 0) { return; }

    const col: number = floor(mouseX / (width / 3));

    if (!numberSet) {
        if (col === 1) {
            numberSet = true;
            showText("Guess the number!");
        } else {
            player = player + counting(col, player);
            showText(`Nummer: ${player}`);
        }
    } else if (numberSet) {
        guesser = guesser + counting(col, guesser);
        showText(`Nummer: ${guesser}`);

        if (col === 1) {
            if (calc(player, guesser) === "Gewonnen!") {
                winner = "guesser";
            } else {
                showText(`Nummer ${calc(player, guesser)} ${guesser}`);
                tries--;
            }
        }
    }

    if (winner) {
        showText("Gewonnen!");
    }

    if (tries === 0) {
        showText("You took too many tries");
    }
}

function drawBoard() {
    background("white");
    fill("red");
    rect(0, 0, width / 3, height * 2 / 3);
    fill("blue");
    rect(width / 3, 0, width / 3, height * 2 / 3);
    fill("green");
    rect(width * 2 / 3, 0, width / 3, height * 2 / 3);

    textSize(80);
    textAlign(CENTER, CENTER);
    fill("black");
    text("-", 0, 0, width / 3, height * 2 / 3);
    text("OK", width / 3, 0, width / 3, height * 2 / 3);
    text("+", width * 2 / 3, 0, width / 3, height * 2 / 3);
}

function showText(msg: string) {
    fill("white");
    rect(0, height * 2 / 3, width, height / 3);
    fill("black");
    textSize(50);
    textAlign(CENTER, CENTER);
    text(msg, 0, height * 2 / 3, width, height / 3);
}

function counting(col: number, p: number) {
    if (col === 0 && p !== 0) {
        return -1;
    } else if (col === 2) {
        return +1;
    } else {
        return 0;
    }
}

function calc(a: number, b: number) {
    if (a === b) {
        return "Gewonnen!";
    } else if (a < b) {
        return "kleiner";
    } else if (a > b) {
        return "größer";
    }
}