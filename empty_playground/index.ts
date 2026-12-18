type Snowflake = { x: number, y: number, speed: number, size: number };

const CANVAS_SIZE: number = 700;
const SNOWFLAKE_COUNT: number = 70;
const TREE_COUNT: number = 7;
const TREE_WIDTH: number = 80;
const TREE_HEIGHT: number = 110;
const TREE_SPACING: number = 95;
const TREE_LEFT_MARGIN: number = 10;

const snowflakes: Snowflake[] = [];

function setup(): void {
    createCanvas(CANVAS_SIZE, CANVAS_SIZE);

    for (let i: number = 0; i < SNOWFLAKE_COUNT; i++) {
        const snowflake: Snowflake = {
            x: random(width),
            y: random(height),
            speed: random(1, 3),
            size: random(3, 7)
        };

        snowflakes.push(snowflake);
    }
}

function draw(): void {
    background("midnightblue");

    for (let i: number = 0; i < TREE_COUNT; i++) {
        const treeX: number = i * TREE_SPACING + TREE_LEFT_MARGIN;
        const treeY: number = height - TREE_HEIGHT;

        drawTree(treeX, treeY);
    }

    for (const snowflake of snowflakes) {
        snowflake.y = snowflake.y + snowflake.speed;

        if (snowflake.y > height) {
            snowflake.y = 0;
            snowflake.x = random(width);
        }

        fill("white");
        noStroke();
        ellipse(snowflake.x, snowflake.y, snowflake.size, snowflake.size);
    }
}

/** Draws one decorated tree at the given position. */
function drawTree(x: number, y: number): void {
    push();
    translate(x, y);

    noStroke();
    fill("forestgreen");
    triangle(20, 30, 60, 30, 40, 0);
    triangle(10, 60, 70, 60, 40, 10);
    triangle(0, 90, 80, 90, 40, 30);

    fill("brown");
    rect(30, 90, 20, 20);

    fill("red");
    ellipse(25, 40, 8, 8);

    fill("yellow");
    ellipse(50, 60, 8, 8);

    fill("deepskyblue");
    ellipse(35, 75, 8, 8);

    fill("orange");
    ellipse(40, 25, 8, 8);

    fill("hotpink");
    ellipse(18, 55, 8, 8);

    fill("gold");
    ellipse(62, 45, 8, 8);

    fill("violet");
    ellipse(48, 80, 8, 8);

    fill("cyan");
    ellipse(30, 68, 8, 8);

    pop();
}