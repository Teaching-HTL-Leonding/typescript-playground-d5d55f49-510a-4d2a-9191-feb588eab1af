const symbols: string[] = ["🪨", "✂️", "📃"];
let currentPlayer: string = "Player 1";
let winner: string = "";
let player1: string = "";
let player2: string = "";

function setup() {
    createCanvas(600, 300);
    noStroke();
    drawBoard();
    showText("Player 1 ist dran");
}

function mouseClicked() {
    if (winner) { return; }

    const col: number = floor(mouseX / (width / 3));

    if (currentPlayer === "Player 1") {
        currentPlayer = "Player 2";
        player1 = symbols[col];
        showText("Player 2 ist dran");
    } else if (currentPlayer === "Player 2") {
        player2 = symbols[col];
        winner = setWinner(player1, player2);
        showText(`${player1} - ${player2}  ${winner}`);
    }
}

function drawBoard() {
    background("white");

    fill("yellow");
    rect(0, 0, width / 3, height * 2 / 3);
    fill("blue");
    rect(width / 3, 0, width / 3, height * 2 / 3);
    fill("red");
    rect(width * 2 / 3, 0, width / 3, height * 2 / 3);

    textSize(80);
    textAlign(CENTER, CENTER);
    text(symbols[0], 0, 0, width / 3, height * 2 / 3);
    text(symbols[1], width / 3, 0, width / 3, height * 2 / 3);
    text(symbols[2], width * 2 / 3, 0, width / 3, height * 2 / 3);
}

function showText(msg: string) {
    fill("white");
    rect(0, height * 2 / 3, width, height / 3);
    fill("black");
    textSize(40);

    text(msg, 0, height * 2 / 3, width, height / 3);
}

function setWinner(a: string, b: string): string { 
    if (a === b) {
        return "Unentschieden";
    } else if ((a === "🪨" && b === "✂️") || (a === "✂️" && b === "📃") || (a === "📃" && b === "🪨")) {
        return "Player 1 hat gewonnen";
    } else {
        return "Player 2 hat gewonnen";
    }
}