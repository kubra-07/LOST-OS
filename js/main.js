// =====================================
// LOST.OS - MAIN SYSTEM
// =====================================

// Load saved progress
let unlockedLevel =
    Number(localStorage.getItem("lostOS_unlockedLevel")) || 1;

let memoryProgress = JSON.parse(
    localStorage.getItem("lostOS_memoryProgress")
) || {
    level1: false,
    level2: false,
    level3: false
};


// =====================================
// MEMORY PROGRESS TRACKER
// =====================================

function updateMemoryProgress(level) {

    memoryProgress[`level${level}`] = true;

    localStorage.setItem(
        "lostOS_memoryProgress",
        JSON.stringify(memoryProgress)
    );

    const completed = Object.values(memoryProgress)
        .filter(Boolean).length;

    console.log("MEMORY FRAGMENTS: " + completed + "/3");
}


// =====================================
// START SCREEN
// =====================================

const startButton = document.getElementById("start-button");

startButton.addEventListener("click", showWelcome);


function showWelcome() {

    document.getElementById("boot-screen").innerHTML = `
        <div class="boot-content">
            <h1>WELCOME</h1>

            <p class="subtitle">LOST.OS DESKTOP</p>

            <div class="terminal-text">
                <p>SYSTEM BOOT SUCCESSFUL</p>
                <p>USER SESSION CREATED</p>
                <p>HOMEPAGE STILL MISSING</p>
                <p>3 MEMORY FRAGMENTS REQUIRED</p>
            </div>

            <button onclick="openDesktop()">
                OPEN DESKTOP
            </button>
        </div>
    `;
}


// =====================================
// DESKTOP
// =====================================

function openDesktop() {

    const completed = Object.values(memoryProgress)
        .filter(Boolean).length;

    document.getElementById("boot-screen").innerHTML = `

        <div class="desktop">

            <header class="taskbar">
                <span>LOST.OS</span>
                <span>SYSTEM 404</span>
            </header>

            <div class="desktop-icons">

                <button onclick="openFiles()">
                    📁 MY FILES
                </button>

                <button onclick="openTerminal()">
                    💻 TERMINAL
                </button>

                <button onclick="startGame()">
                    🎮 START ADVENTURE
                </button>

                <button onclick="startPuzzle()"
                    ${unlockedLevel < 2 ? "disabled" : ""}>
                    🔐 SYSTEM BREACH
                </button>

                <button onclick="startMaze()"
                    ${unlockedLevel < 3 ? "disabled" : ""}>
                    🧩 THE LOST MAZE
                </button>

                <button onclick="showStatus()">
                    ⚙ SYSTEM STATUS
                </button>

            </div>

            <div id="desktop-window">

                <h2>WELCOME TO LOST.OS</h2>

                <p>YOUR HOMEPAGE IS MISSING.</p>

                <p>FIND THREE MEMORY FRAGMENTS.</p>

                <h3>MEMORY PROGRESS</h3>

                <p>${completed}/3 FRAGMENTS RECOVERED</p>

                <p>LEVEL 1: ${memoryProgress.level1 ? "RECOVERED" : "MISSING"}</p>

                <p>LEVEL 2: ${memoryProgress.level2 ? "RECOVERED" : "MISSING"}</p>

                <p>LEVEL 3: ${memoryProgress.level3 ? "RECOVERED" : "MISSING"}</p>

            </div>

            <footer>
                USER: GUEST | MEMORY: ${3 - completed} FRAGMENTS LOST
            </footer>

        </div>
    `;
}


// =====================================
// MY FILES
// =====================================

function openFiles() {

    document.getElementById("desktop-window").innerHTML = `

        <h2>MY FILES</h2>

        <p>📄 homepage_backup.dat — CORRUPTED</p>

        <p>📄 memory_fragment_01.dat — MISSING</p>

        <p>📄 classified.txt — LOCKED</p>

    `;
}


// =====================================
// TERMINAL
// =====================================

function openTerminal() {

    document.getElementById("desktop-window").innerHTML = `

        <h2>TERMINAL</h2>

        <p>> LOST.OS TERMINAL READY</p>

        <form id="terminal-form">

            <input
                id="terminal-input"
                type="text"
                placeholder="Type help here"
                autocomplete="off"
            >

            <button type="submit">EXECUTE</button>

        </form>

        <p id="terminal-output">
            Waiting for command...
        </p>

    `;

    document.getElementById("terminal-form")
        .addEventListener("submit", function(event) {

            event.preventDefault();

            const command = document.getElementById("terminal-input")
                .value.trim().toLowerCase();

            const commands = {

                help: "Commands: help, status, files, play",

                status: "SYSTEM 404 | MEMORY FRAGMENTS: " +
                    Object.values(memoryProgress).filter(Boolean).length + "/3",

                files: "homepage_backup.dat, classified.txt",

                play: "Starting adventure..."

            };

            if (command === "play") {
                startGame();
                return;
            }

            document.getElementById("terminal-output").textContent =
                commands[command] || "UNKNOWN COMMAND. TYPE HELP.";

        });
}


// =====================================
// SYSTEM STATUS
// =====================================

function showStatus() {

    const completed = Object.values(memoryProgress)
        .filter(Boolean).length;

    document.getElementById("desktop-window").innerHTML = `

        <h2>SYSTEM STATUS</h2>

        <p>STATUS: ${completed === 3 ? "RESTORED" : "CRITICAL"}</p>

        <p>HOMEPAGE: ${completed === 3 ? "RECOVERED" : "NOT FOUND"}</p>

        <p>MEMORY FRAGMENTS: ${completed}/3</p>

        <p>UNLOCKED LEVEL: ${unlockedLevel}</p>

    `;
}


// =====================================
// GAME LAUNCHERS
// =====================================

function startGame() {
    startPlatformer();
}

function openPuzzle() {
    startPuzzle();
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

    openDesktop();
}
