let currentPlayer: string = "Kind 1";

function setup() {
    createCanvas(600, 300);
    background("white");
    noStroke();

    fill("yellow");
    rect(0, 0, width / 3, height);
    fill("blue");
    rect(width / 3, 0, width / 3, height);
    fill("red");
    rect(width * 2 / 3, 0, width / 3, height);

    textSize(90);
    textAlign(CENTER, CENTER);
    text("🪨", 0, 0, width / 3, height * 2 / 3);
    text("✂️", width / 3, 0, width / 3, height * 2 / 3);
    text("📃", width * 2 / 3, 0, width / 3, height * 2 / 3);

    fill("white");
    rect(0, height * 2 / 3, width, height / 3);

    fill("black");
    textSize(40);
    text(`${currentPlayer} ist dran`, 0, height * 2 / 3, width, height / 3);
}


function mouseClicked() {
    let winner: string = "";
    let kind1: string = "";
    let kind2: string = "";
    
    const col: number = floor(mouseX / (width / 3));

    if (mouseX < 0 || mouseX >= width || mouseY < 0 || mouseY >= height) { return; }
    if (winner) { return; }

    if (currentPlayer === "Kind1") {
        if (col === 0) {
            kind1 = "🪨";
        } else if (col === 1) {
            kind1 = "✂️";
        } else {
            kind1 = "📃";
        }
        currentPlayer = "Kind2";
        fill("white");
        rect(0, height * 2 / 3, width, height / 3);
        text("Kind 2 ist dran", 0, height * 2 / 3, width, height / 3);
    } else if (currentPlayer = "Kind2") {
        if (col === 0) {
            kind2 = "🪨";
        } else if (col === 1) {
            kind2 = "✂️";
        } else {
            kind2 = "📃";
        }
        currentPlayer = "";
        if (kind1 === kind2) {
            winner = "Unentschieden";
        } else if (kind1 === "🪨" && kind2 === "✂️") {
            winner = kind1;
        } else if (kind1 === "✂️" && kind2 === "🪨") {
            winner = kind2;
        } else if (kind1 === "✂️" && kind2 === "📃") {
            winner = kind1;
        } else if (kind1 === "📃" && kind2 === "✂️") {
            winner = kind2;
        } else if (kind1 === "📃" && kind2 === "🪨") {
            winner = kind1;
        } else if (kind1 === "🪨" && kind2 === "📃") {
            winner = kind2;
        }
    }

    

}