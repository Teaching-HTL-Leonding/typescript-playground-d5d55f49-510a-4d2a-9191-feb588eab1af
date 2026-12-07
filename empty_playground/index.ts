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
let board: string[] = ["", "", "", "", "", "", "", "", ""];
let winner: string = "";

function mouseClicked() {
    if (winner) { return; }

    if (mouseX < 0 || mouseX >= width || mouseY < 0 || mouseY >= height) { return; }

    const col: number = Math.floor(mouseX / (width / 3));
    const row: number = Math.floor(mouseY / (height / 3));
    const index: number = row * 3 + col;

    if (board[index]) { return; }

    board[index] = currentPlayer;
    textSize(100);
    textAlign(CENTER, CENTER);
    text(currentPlayer, col * width / 3, row * height / 3, width / 3, height / 3);

    if (currentPlayer === "🎄") {
        currentPlayer = "🎁";
    } else {
        currentPlayer = "🎄";
    }

    if (board[0] !== "" && board[0] === board[1] && board[0] === board[2]) {
        winner = board[0];
    } else if (board[3] !== "" && board[3] === board[4] && board[3] === board[5]) {
        winner = board[3];
    } else if (board[6] !== "" && board[6] === board[7] && board[6] === board[8]) {
        winner = board[6];
    } else if (board[0] !== "" && board[0] === board[3] && board[0] === board[6]) {
        winner = board[0];
    } else if (board[1] !== "" && board[1] === board[4] && board[1] === board[7]) {
        winner = board[1];
    } else if (board[2] !== "" && board[2] === board[5] && board[2] === board[8]) {
        winner = board[2]
    } else if (board[0] !== "" && board[0] === board[4] && board[0] === board[8]) {
        winner = board[0];
    } else if (board[6] !== "" && board[6] === board[4] && board[6] === board[2]) {
        winner = board[6];
    }

    if (winner) {
        textSize(80);
        text(`${winner} gewinnt!`, 0, 0, width, height);
    } else if (!board.includes("")) {
        textSize(80);
        text("Unentschieden!", 0, 0, width, height);
    }
}