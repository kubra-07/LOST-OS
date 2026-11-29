const platformer = {
    canvas: null,
    ctx: null,
    player: { x: 40, y: 305, w: 28, h: 45, vy: 0, grounded: false },
    keys: {},
    fragments: [],
    collected: 0,
    animation: null,

    platforms: [
        { x: 0, y: 350, w: 800, h: 100 },
        { x: 100, y: 290, w: 130, h: 15 },
        { x: 350, y: 250, w: 130, h: 15 },
        { x: 580, y: 290, w: 130, h: 15 }
    ],

    obstacles: [],

    start() {
        const area = document.getElementById("desktop-window");

        if (this.animation) cancelAnimationFrame(this.animation);

        this.player = { x: 40, y: 305, w: 28, h: 45, vy: 0, grounded: false };
        this.collected = 0;
        this.keys = {};

        this.fragments = [
            { x: 160, y: 255, taken: false },
            { x: 410, y: 215, taken: false },
            { x: 640, y: 255, taken: false }
        ];

        this.obstacles = [
            { x: 270, y: 325, w: 25, h: 25, speed: 2, min: 250, max: 330 },
            { x: 500, y: 325, w: 25, h: 25, speed: 2.5, min: 480, max: 560 }
        ];

        area.innerHTML = `
            <div id="game-container">
                <div class="game-header">
                    <span>DATA RUNNER</span>
                    <span>LEVEL 01 / 03</span>
                </div>

                <div class="game-info">
                    MEMORY FRAGMENTS:
                    <span id="fragment-count">0 / 3</span>
                </div>

                <p id="game-message" style="color:#ff5577">
                    WARNING: CORRUPTED DATA DETECTED
                </p>

                <canvas id="game-canvas" width="800" height="450"></canvas>

                <div class="game-controls">
                    <button id="left-btn">◀ LEFT</button>
                    <button id="jump-btn">▲ JUMP</button>
                    <button id="right-btn">RIGHT ▶</button>
                </div>

                <p class="game-instructions">
                    Avoid red blocks. Collect 3 fragments and reach the portal!
                </p>
            </div>
        `;

        this.canvas = document.getElementById("game-canvas");
        this.ctx = this.canvas.getContext("2d");

        document.onkeydown = (e) => {
            this.keys[e.key.toLowerCase()] = true;
            if (["ArrowLeft", "ArrowRight", "ArrowUp", " "].includes(e.key)) e.preventDefault();
        };

        document.onkeyup = (e) => {
            this.keys[e.key.toLowerCase()] = false;
        };

        this.bindButton("left-btn", "left");
        this.bindButton("right-btn", "right");
        this.bindButton("jump-btn", "jump");

        this.loop();
    },

    bindButton(id, action) {
        const button = document.getElementById(id);

        button.addEventListener("pointerdown", (e) => {
            e.preventDefault();
            this.keys[action] = true;
        });

        ["pointerup", "pointerleave", "pointercancel"].forEach(eventName => {
            button.addEventListener(eventName, () => {
                this.keys[action] = false;
            });
        });
    },

    update() {
        const p = this.player;
        const oldBottom = p.y + p.h;

        p.vx = 0;

        if (this.keys.arrowleft || this.keys.a || this.keys.left) p.vx = -4;
        if (this.keys.arrowright || this.keys.d || this.keys.right) p.vx = 4;

        if ((this.keys.arrowup || this.keys[" "] || this.keys.w || this.keys.jump) && p.grounded) {
            p.vy = -12;
            p.grounded = false;
        }

        p.x += p.vx;
        p.vy += 0.55;
        p.y += p.vy;
        p.grounded = false;

        p.x = Math.max(0, Math.min(800 - p.w, p.x));

        this.platforms.forEach(platform => {
            if (
                p.vy >= 0 &&
                oldBottom <= platform.y &&
                p.y + p.h >= platform.y &&
                p.x + p.w > platform.x &&
                p.x < platform.x + platform.w
            ) {
                p.y = platform.y - p.h;
                p.vy = 0;
                p.grounded = true;
            }
        });

        this.fragments.forEach(fragment => {
            if (
                !fragment.taken &&
                p.x < fragment.x + 18 &&
                p.x + p.w > fragment.x &&
                p.y < fragment.y + 18 &&
                p.y + p.h > fragment.y
            ) {
                fragment.taken = true;
                this.collected++;

                document.getElementById("fragment-count").textContent =
                    this.collected + " / 3";
            }
        });

        this.obstacles.forEach(obstacle => {
            obstacle.x += obstacle.speed;

            if (obstacle.x >= obstacle.max || obstacle.x <= obstacle.min) {
                obstacle.speed *= -1;
            }

            if (
                p.x < obstacle.x + obstacle.w &&
                p.x + p.w > obstacle.x &&
                p.y < obstacle.y + obstacle.h &&
                p.y + p.h > obstacle.y
            ) {
                p.x = 40;
                p.y = 305;
                p.vy = 0;

                document.getElementById("game-message").textContent =
                    "PLAYER RESET! AVOID CORRUPTED DATA!";
            }
        });

        if (p.y > 450) {
            p.x = 40;
            p.y = 305;
            p.vy = 0;
        }

        if (this.collected === 3 && p.x > 740 && p.y + p.h >= 350) {
            this.win();
        }
    },

    draw() {
        const ctx = this.ctx;

        ctx.fillStyle = "#09051d";
        ctx.fillRect(0, 0, 800, 450);

        ctx.fillStyle = "#514078";

        for (let i = 0; i < 35; i++) {
            ctx.fillRect((i * 137) % 800, (i * 71) % 300, 3, 3);
        }

        this.platforms.forEach(platform => {
            ctx.fillStyle = "#24104d";
            ctx.fillRect(platform.x, platform.y, platform.w, platform.h);

            ctx.strokeStyle = "#a855f7";
            ctx.lineWidth = 3;
            ctx.strokeRect(platform.x, platform.y, platform.w, platform.h);
        });

        ctx.strokeStyle = "#00ff99";
        ctx.lineWidth = 4;
        ctx.strokeRect(750, 300, 35, 50);

        this.fragments.forEach(fragment => {
            if (!fragment.taken) {
                ctx.fillStyle = "#00e5ff";
                ctx.fillRect(fragment.x, fragment.y, 18, 18);
            }
        });

        this.obstacles.forEach(obstacle => {
            ctx.fillStyle = "#ff1744";
            ctx.fillRect(obstacle.x, obstacle.y, obstacle.w, obstacle.h);
        });

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(this.player.x, this.player.y, this.player.w, this.player.h);

        ctx.fillStyle = "#00e5ff";
        ctx.fillRect(this.player.x + 6, this.player.y + 9, 6, 6);
    },

    loop() {
        this.update();
        this.draw();
        this.animation = requestAnimationFrame(() => this.loop());
    },

    win() {
        if (this.animation) cancelAnimationFrame(this.animation);

        document.getElementById("game-container").innerHTML = `
            <h2 style="color:#00ff99">LEVEL 01 COMPLETE!</h2>
            <p>ALL THREE MEMORY FRAGMENTS RESTORED.</p>
            <button onclick="completeLevel(1)">UNLOCK LEVEL 2</button>
        `;
    }
};

function startPlatformer() {
    platformer.start();
}
