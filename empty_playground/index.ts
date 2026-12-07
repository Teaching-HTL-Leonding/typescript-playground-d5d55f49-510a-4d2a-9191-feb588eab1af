let board: boolean[] = [true, true, true, true, true, true, true, true, true];


function setup() {
    createCanvas(600, 600);
    background("black");

    lamps(0, 0);
    lamps(0, 1);
    lamps(1, 0);
    lamps(1, 1);
    lamps(2, 1);
    lamps(1, 2);
    lamps(2, 2);
    lamps(0, 2);
    lamps(2, 0);
}

function lamps(col: number, row: number) {

    const index: number = row * 3 + col;

    stroke("black");
    strokeWeight(10);

    if (board[index]) {
        fill("yellow");
    } else {
        fill("grey");
    }
    rect(col * width / 3, row * height / 3, width / 3, height / 3);
}

function mouseClicked() {

    if (!board.includes(true)) { return; }

    if (mouseX < 0 || mouseX >= width || mouseY < 0 || mouseY >= height) { return; }

    const col: number = Math.floor(mouseX / (width / 3));
    const row: number = Math.floor(mouseY / (height / 3));

    toggle(col, row);
    toggle(col - 1, row);
    toggle(col, row - 1);
    toggle(col + 1, row);
    toggle(col, row + 1);

    textSize(80);   
    textAlign(CENTER, CENTER);
    fill("yellow");

    if (!board.includes(true)) {
        text("You won", 0, 0, width, height);
    }

}

function toggle(col: number, row: number) {

    if (col < 0 || col > 2 || row < 0 || row > 2) { return; }

    const index: number = row * 3 + col;

    if (board[index]) {
        board[index] = false;
    } else {
        board[index] = true;
    }
    lamps(col, row);

}
