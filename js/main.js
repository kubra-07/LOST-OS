// =====================================
// LOST.OS — THE HAUNTED SYSTEM
// =====================================

let unlockedLevel =
    Number(localStorage.getItem("lostOS_unlockedLevel")) || 1;

let memoryProgress = JSON.parse(
    localStorage.getItem("lostOS_memoryProgress")
) || {
    level1: false,
    level2: false,
    level3: false
};

function updateMemoryProgress(level) {
    memoryProgress[`level${level}`] = true;

    localStorage.setItem(
        "lostOS_memoryProgress",
        JSON.stringify(memoryProgress)
    );
}

function getCompleted() {
    return Object.values(memoryProgress).filter(Boolean).length;
}

// =====================================
// BOOT SCREEN
// =====================================

const startButton = document.getElementById("start-button");

startButton.addEventListener("click", showWelcome);

function showWelcome() {
    document.getElementById("boot-screen").innerHTML = `
        <div class="boot-content horror-panel">
            <p class="warning">⚠ UNKNOWN SYSTEM DETECTED ⚠</p>
            <h1>LOST.OS</h1>
            <p class="subtitle">THE HAUNTED SYSTEM</p>

            <div class="terminal-text">
                <p>UNKNOWN USER DETECTED...</p>
                <p>HOMEPAGE: DESTROYED</p>
                <p>THREE FILES: CORRUPTED</p>
                <p>WARNING: SOMETHING IS STILL RUNNING</p>
            </div>

            <p class="loading-message">
                DO NOT TRUST THE SYSTEM.
            </p>

            <button onclick="openDesktop()">
                ENTER THE HAUNTED SYSTEM
            </button>
        </div>
    `;
}

// =====================================
// MAIN DESKTOP
// =====================================

function openDesktop() {
    const completed = getCompleted();

    document.getElementById("boot-screen").innerHTML = `
        <div class="desktop horror-desktop">

            <header class="taskbar">
                <span>☠ LOST.OS</span>
                <span class="system-warning">SYSTEM STATUS: CRITICAL</span>
            </header>

            <section class="error-banner">
                <p class="error-code">ERROR 404</p>
                <h1>HOMEPAGE NOT FOUND</h1>
                <p>THE SYSTEM HAS LOST ITS MEMORY.</p>
                <p class="warning">SOMETHING IS WATCHING YOU...</p>
            </section>

            <section class="game-section">
                <h2>RECOVER THE CORRUPTED FILES</h2>
                <p class="section-subtitle">
                    Complete each level to restore the system.
                </p>

                <div class="desktop-icons">

                    <button onclick="startGame()" class="game-icon">
                        <span>☠</span>
                        DATA RUNNER
                        <small>LEVEL 01 · ${memoryProgress.level1 ? "RECOVERED" : "AVAILABLE"}</small>
                    </button>

                    <button onclick="startPuzzle()"
                        class="game-icon"
                        ${unlockedLevel < 2 ? "disabled" : ""}>
                        <span>🔒</span>
                        SYSTEM BREACH
                        <small>LEVEL 02 · ${memoryProgress.level2 ? "RECOVERED" : unlockedLevel < 2 ? "LOCKED" : "AVAILABLE"}</small>
                    </button>

                    <button onclick="startMaze()"
                        class="game-icon"
                        ${unlockedLevel < 3 ? "disabled" : ""}>
                        <span>👁</span>
                        THE LOST MAZE
                        <small>LEVEL 03 · ${memoryProgress.level3 ? "RECOVERED" : unlockedLevel < 3 ? "LOCKED" : "AVAILABLE"}</small>
                    </button>

                </div>
            </section>

            <section class="recovery-panel">
                <h3>MEMORY RECOVERY</h3>
                <p class="progress-number">${completed} / 3 FRAGMENTS</p>
                <div class="progress-track">
                    <div class="progress-fill"
                        style="width:${completed * 33.333}%"></div>
                </div>

                <p>01 — ${memoryProgress.level1 ? "RECOVERED" : "MISSING"}</p>
                <p>02 — ${memoryProgress.level2 ? "RECOVERED" : "MISSING"}</p>
                <p>03 — ${memoryProgress.level3 ? "RECOVERED" : "MISSING"}</p>
            </section>

            <nav class="system-nav">
                <button onclick="openFiles()">FILES</button>
                <button onclick="openTerminal()">TERMINAL</button>
                <button onclick="open404Console()">404 CONSOLE</button>
                <button onclick="showStatus()">SYSTEM STATUS</button>
            </nav>

            <section id="desktop-window" class="game-window">
                <h2>⚠ SYSTEM WARNING</h2>
                <p>SELECT A FILE TO BEGIN RECOVERY.</p>
                <p class="warning">YOU WERE NOT SUPPOSED TO FIND THIS SYSTEM.</p>
            </section>

            <footer>
                USER: UNKNOWN | FRAGMENTS LOST: ${3 - completed}
            </footer>
        </div>
    `;
}

// =====================================
// RETURN TO DESKTOP
// =====================================

function returnToDesktop() {
    if (typeof platformer !== "undefined" && platformer.animation) {
        cancelAnimationFrame(platformer.animation);
        platformer.animation = null;
    }

    document.onkeydown = null;
    document.onkeyup = null;

    openDesktop();
}

// =====================================
// FILES
// =====================================

function openFiles() {
    document.getElementById("desktop-window").innerHTML = `
        <h2>☠ CORRUPTED FILE DIRECTORY</h2>
        <p>homepage_backup.dat — <span class="warning">DESTROYED</span></p>
        <p>memory_fragment_01.dat — ${memoryProgress.level1 ? "RECOVERED" : "MISSING"}</p>
        <p>memory_fragment_02.dat — ${memoryProgress.level2 ? "RECOVERED" : "MISSING"}</p>
        <p>memory_fragment_03.dat — ${memoryProgress.level3 ? "RECOVERED" : "MISSING"}</p>
        <p>classified.txt — <span class="warning">DO NOT OPEN</span></p>
        <button onclick="returnToDesktop()">RETURN TO DESKTOP</button>
    `;
}

// =====================================
// TERMINAL
// =====================================

function openTerminal() {
    document.getElementById("desktop-window").innerHTML = `
        <h2>☠ HAUNTED TERMINAL</h2>
        <p>> CONNECTION ESTABLISHED...</p>

        <form id="terminal-form">
            <input id="terminal-input"
                type="text"
                placeholder="Enter command..."
                autocomplete="off">
            <button type="submit">EXECUTE</button>
        </form>

        <p id="terminal-output">Waiting for command...</p>
        <button onclick="returnToDesktop()">RETURN TO DESKTOP</button>
    `;

    document.getElementById("terminal-form")
        .addEventListener("submit", function(event) {
            event.preventDefault();

            const command = document.getElementById("terminal-input")
                .value.trim().toLowerCase();

            const commands = {
                help: "Commands: help, status, files, play, exit",
                status: `SYSTEM CRITICAL | FRAGMENTS: ${getCompleted()}/3`,
                files: "homepage_backup.dat, classified.txt",
                play: "Opening DATA RUNNER...",
                exit: "Returning to desktop..."
            };

            if (command === "play") {
                startGame();
                return;
            }

            if (command === "exit") {
                returnToDesktop();
                return;
            }

            document.getElementById("terminal-output").textContent =
                commands[command] || "UNKNOWN COMMAND. SOMETHING BLOCKED IT.";
        });
}

// =====================================
// 404 CONSOLE
// =====================================

function open404Console() {
    document.getElementById("desktop-window").innerHTML = `
        <h2 class="error-code">ERROR 404</h2>
        <h3>THE FILE YOU SEEK DOES NOT EXIST.</h3>
        <p>THE HOMEPAGE HAS BEEN ERASED.</p>
        <p class="warning">BUT SOMETHING ELSE IS HERE.</p>
        <p>RECOVER ALL THREE MEMORY FRAGMENTS TO RESTORE IT.</p>
        <button onclick="returnToDesktop()">RETURN TO DESKTOP</button>
    `;
}

// =====================================
// SYSTEM STATUS
// =====================================

function showStatus() {
    const completed = getCompleted();

    document.getElementById("desktop-window").innerHTML = `
        <h2>☠ SYSTEM DIAGNOSTICS</h2>
        <p>STATUS: ${completed === 3 ? "RESTORED" : "CRITICAL"}</p>
        <p>HOMEPAGE: ${completed === 3 ? "RECOVERED" : "NOT FOUND"}</p>
        <p>MEMORY FRAGMENTS: ${completed}/3</p>
        <p>UNLOCKED LEVEL: ${Math.min(unlockedLevel, 3)}</p>
        <button onclick="returnToDesktop()">RETURN TO DESKTOP</button>
    `;
}

// =====================================
// GAME LAUNCHERS
// =====================================

function startGame() {
    startPlatformer();
}

function startPuzzle() {
    if (unlockedLevel < 2) return;
    puzzleGame.start();
}

function startMaze() {
    if (unlockedLevel < 3) return;
    mazeGame.start();
}

// =====================================
// LEVEL COMPLETION
// =====================================

function completeLevel(level) {
    updateMemoryProgress(level);

    unlockedLevel = Math.max(unlockedLevel, level + 1);

    localStorage.setItem(
        "lostOS_unlockedLevel",
        unlockedLevel
    );

    returnToDesktop();
}
