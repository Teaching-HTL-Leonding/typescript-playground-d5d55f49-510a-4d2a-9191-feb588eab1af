const symbols: string[] = ["🪨", "✂️", "📃"];

let currentPlayer: string = "Kind 1";
let winner: string = "";
let kind1: string = "";
let kind2: string = ""; 

function setup() {
    createCanvas(600, 300);
    noStroke();
    drawBoard();
    showMessage("Kind 1 ist dran");
}

function mouseClicked() {
    if (winner) {
        winner = "";
        kind1 = "";
        kind2 = "";
        currentPlayer = "Kind 1";
        showMessage("Kind 1 ist dran");
        return;
    }

    if (mouseX < 0 || mouseX >= width || mouseY < 0 || mouseY >= height * 2 / 3) { return; }

    const col: number = floor(mouseX / (width / 3));

    if (currentPlayer === "Kind 1") {
        kind1 = symbols[col];
        currentPlayer = "Kind 2";
        showMessage("Kind 2 ist dran");
    } else {
        kind2 = symbols[col];
        winner = getWinner(kind1, kind2);
        showMessage(`${kind1} vs ${kind2}: ${winner}`);
    }
}

function drawBoard() {
    background("white");
    fill("yellow");
    rect(0, 0, width / 3, height * 2 / 3)
    fill("blue");
    rect(width / 3, 0, width / 3, height * 2 / 3);
    fill("red");
    rect(width * 2 / 3, 0, width / 3, height * 2 / 3);

    textSize(90);
    textAlign(CENTER, CENTER);
    text(symbols[0], 0, 0, width / 3, height * 2 / 3);
    text(symbols[1], width / 3, 0, width / 3, height * 2 / 3);
    text(symbols[2], width * 2 / 3, 0, width / 3, height * 2 / 3);
}

function showMessage(msg: string) {
    fill("white");
    rect(0, height * 2 / 3, width, height / 3);

    fill("black");
    textSize(40);
    textAlign(CENTER, CENTER);
    text(msg, 0, height * 2 / 3, width, height / 3);
}

function getWinner(a: string, b: string): string {
    if (a === b) { return "Unentschieden"; }
    if ((a ===  "🪨" && b === "✂️") || (a === "✂️" && b === "📃") || (a === "📃" && b === "🪨")) {
        return "Kind 1 gewinnt";
    } else {
        return "Kind 2 gewinnt";
    }
}