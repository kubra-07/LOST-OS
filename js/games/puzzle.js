
const puzzleGame = {
    secret: "",
    attempts: 10,
    hintUsed: false,

    start() {
        this.secret = String(Math.floor(1000 + Math.random() * 9000));
        this.attempts = 10;
        this.hintUsed = false;

        document.getElementById("desktop-window").innerHTML = `
            <div id="game-container">
                <div class="game-header">
                    <span>SYSTEM BREACH</span>
                    <span>LEVEL 02 / 03</span>
                </div>

                <h2 style="color:#00e5ff">CRACK THE SECURITY CODE</h2>

                <p style="color:#d8b4fe">
                    Find the four-digit code. You have 10 attempts
                    and one hint.
                </p>

                <h1 id="attempts" style="color:#ff4d9d">
                    ATTEMPTS LEFT: 10
                </h1>

                <input
                    id="code-input"
                    type="text"
                    inputmode="numeric"
                    maxlength="4"
                    placeholder="ENTER 4 DIGITS"
                    style="width:100%;padding:15px;background:#09051d;
                    color:#00e5ff;border:2px solid #a855f7;
                    font-size:22px;text-align:center;"
                >

                <button onclick="puzzleGame.checkCode()">
                    SUBMIT CODE
                </button>

                <button id="hint-button" onclick="puzzleGame.getHint()">
                    GET ONE HINT
                </button>

                <div id="puzzle-feedback"
                     style="color:#00e5ff;margin-top:20px;">
                    SECURITY SYSTEM ONLINE...
                </div>

                <div id="attempt-history"
                     style="color:#d8b4fe;margin-top:15px;">
                </div>
            </div>
        `;
    },

    getHint() {
        if (this.hintUsed) return;

        this.hintUsed = true;

        const position = Math.floor(Math.random() * 4);
        const digit = this.secret[position];

        document.getElementById("puzzle-feedback").textContent =
            `HINT: Position ${position + 1} contains the digit ${digit}.`;

        document.getElementById("hint-button").disabled = true;
        document.getElementById("hint-button").textContent = "HINT USED";
    },

    checkCode() {
        const input = document.getElementById("code-input");
        const guess = input.value;

        if (!/^\d{4}$/.test(guess)) {
            document.getElementById("puzzle-feedback").textContent =
                "ENTER EXACTLY FOUR DIGITS.";
            return;
        }

        let correctPosition = 0;
        let remainingSecret = [];
        let remainingGuess = [];

        for (let i = 0; i < 4; i++) {
            if (guess[i] === this.secret[i]) {
                correctPosition++;
            } else {
                remainingSecret.push(this.secret[i]);
                remainingGuess.push(guess[i]);
            }
        }

        let correctDigit = 0;

        remainingGuess.forEach(digit => {
            const index = remainingSecret.indexOf(digit);

            if (index !== -1) {
                correctDigit++;
                remainingSecret.splice(index, 1);
            }
        });

        this.attempts--;

        document.getElementById("attempts").textContent =
            "ATTEMPTS LEFT: " + this.attempts;

        const wrongDigits = 4 - correctPosition - correctDigit;

        document.getElementById("attempt-history").innerHTML += `
            <div style="padding:10px;margin:8px 0;border:1px solid #514078;">
                <p>YOUR GUESS: ${guess}</p>
                <p style="color:#00ff99">🟢 ${correctPosition} digit(s) in the RIGHT place.</p>
                <p style="color:#ffd54f">🟡 ${correctDigit} digit(s) are in the code, but in the WRONG place.</p>
                <p style="color:#aaaaaa">⚪ ${wrongDigits} digit(s) are NOT in the code.</p>
            </div>
        `;

        if (correctPosition === 4) {
            this.win();
            return;
        }

        if (this.attempts === 0) {
            document.getElementById("puzzle-feedback").innerHTML =
                `ACCESS DENIED! The code was ${this.secret}.` +
                '<br><button onclick="puzzleGame.start()">TRY AGAIN</button>';

            input.disabled = true;
            return;
        }

        document.getElementById("puzzle-feedback").textContent =
            "INCORRECT CODE. USE THE FEEDBACK AND TRY AGAIN.";

        input.value = "";
    },

    win() {
        document.getElementById("game-container").innerHTML = `
            <h1 style="color:#00ff99">ACCESS GRANTED!</h1>
            <h2>SYSTEM BREACH COMPLETE</h2>
            <p>MEMORY FRAGMENT 02 RESTORED.</p>
            <p>LEVEL 02 / 03 COMPLETE</p>
            <button onclick="completeLevel(2)">UNLOCK LEVEL 3</button>
        `;
    }
};

function startPuzzle() {
    puzzleGame.start();
}
