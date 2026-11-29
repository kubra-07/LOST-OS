
const mazeGame = {
    grid: [
        "##########",
        "#P...#...#",
        "###.#.#..#",
        "#...#.#.##",
        "#.###....#",
        "#.....##.#",
        "##.##....#",
        "#....##..#",
        "#.F......#",
        "########E"
    ],

    player: { x: 1, y: 1 },
    fragment: { x: 2, y: 8 },
    collected: false,

    start() {
        this.player = { x: 1, y: 1 };
        this.collected = false;

        document.getElementById("desktop-window").innerHTML = `
            <div id="game-container">
                <div class="game-header">
                    <span>THE LOST MAZE</span>
                    <span>LEVEL 03 / 03</span>
                </div>

                <h2 style="color:#00e5ff">FIND THE FINAL MEMORY</h2>

                <p id="maze-status" style="color:#00ff99">
                    MEMORY FRAGMENT: NOT FOUND
                </p>

                <canvas id="maze-canvas"
                    width="500" height="500"
                    style="width:100%;max-width:500px;border:2px solid #a855f7;">
                </canvas>

                <div class="game-controls">
                    <button onclick="mazeGame.move(0,-1)">▲ UP</button>
                </div>

                <div class="game-controls">
                    <button onclick="mazeGame.move(-1,0)">◀ LEFT</button>
                    <button onclick="mazeGame.move(0,1)">▼ DOWN</button>
                    <button onclick="mazeGame.move(1,0)">RIGHT ▶</button>
                </div>

                <p style="color:#d8b4fe;text-align:center">
                    Collect the cyan memory fragment and reach the exit!
                </p>
            </div>
        `;

        this.draw();
    },

    move(dx, dy) {
        const nx = this.player.x + dx;
        const ny = this.player.y + dy;

        if (ny < 0 || ny >= this.grid.length) return;
        if (nx < 0 || nx >= this.grid[ny].length) return;

        if (this.grid[ny][nx] === "#") return;

        this.player.x = nx;
        this.player.y = ny;

        if (this.player.x === this.fragment.x &&
            this.player.y === this.fragment.y) {
            this.collected = true;
            document.getElementById("maze-status").textContent =
                "MEMORY FRAGMENT: RESTORED!";
        }

        if (this.grid[ny][nx] === "E" && this.collected) {
            this.win();
            return;
        }

        this.draw();
    },

    draw() {
        const canvas = document.getElementById("maze-canvas");
        const ctx = canvas.getContext("2d");

        const size = 50;

        ctx.fillStyle = "#09051d";
        ctx.fillRect(0, 0, 500, 500);

        for (let y = 0; y < this.grid.length; y++) {
            for (let x = 0; x < this.grid[y].length; x++) {
                const cell = this.grid[y][x];

                if (cell === "#") {
                    ctx.fillStyle = "#514078";
                    ctx.fillRect(x * size, y * size, size - 2, size - 2);
                }

                if (cell === "E") {
                    ctx.fillStyle = "#00ff99";
                    ctx.fillRect(x * size, y * size, size - 2, size - 2);
                }
            }
        }

        if (!this.collected) {
            ctx.fillStyle = "#00e5ff";
            ctx.fillRect(
                this.fragment.x * size + 10,
                this.fragment.y * size + 10,
                28, 28
            );
        }

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(
            this.player.x * size + 10,
            this.player.y * size + 10,
            28, 28
        );
    },

    win() {
        document.getElementById("game-container").innerHTML = `
            <h1 style="color:#00ff99">SYSTEM RESTORED!</h1>
            <h2>THE LOST HOMEPAGE HAS BEEN FOUND</h2>
            <p>ALL THREE MEMORY FRAGMENTS RECOVERED.</p>
            <p>MISSION COMPLETE — THANK YOU, USER.</p>
            <button onclick="completeLevel(3)">RETURN TO DESKTOP</button>
        `;
    }
};

function startMaze() {
    mazeGame.start();
}
