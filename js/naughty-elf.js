
/* =========================================
   NAUGHTY ELF - COMPLETE EVIL MODE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const $ = id => document.getElementById(id);

    const startButton = $("startElfGame");
    const gameArea = $("elfGameArea");
    const playground = $("elfPlayground");
    const elf = $("naughtyElfTarget");
    const resultArea = $("elfGameResult");
    const restartButton = $("elfRestartBtn");
    const fakeWinButton = $("elfFakeWin");

    if (!startButton || !gameArea || !playground ||
        !elf || !resultArea || !restartButton) {
        console.error("Naughty Elf: Required HTML elements missing.");
        return;
    }

    let round = 1;
    let lives = 3;
    let timeLeft = 30;
    let clicks = 0;
    let misses = 0;
    let roundHits = 0;
    let timer = null;
    let gameActive = false;
    let startTime = 0;

    let fakeElves = [];
    let presents = [];
// Christmas prize collection
let availablePrizes = [
    "🎧 Premium Headphones",
    "📱 Mystery Smartphone",
    "📚 A Set of Books",
    "🎂 A Delicious Cake",
    "⌚ A Smart Watch",
    "🎮 A Gaming Surprise",
    "🎁 A Mystery Gift"
];
    const instructions = [
        "ROUND 1: Catch the escaping elf!",
        "ROUND 2: Find the REAL elf!",
        "ROUND 3: Find the elf hiding!",
        "ROUND 4: DON'T TRUST THE WIN BUTTON!",
        "ROUND 5: SANTA'S FINAL REVENGE!"
    ];

    const targets = [3, 4, 5, 6, 8];

    const fakeCharacters = ["🎅", "🦌", "🎄", "⛄"];

    const clonePositions = [
        { left: "10%", top: "12%" },
        { left: "75%", top: "12%" },
        { left: "10%", top: "72%" },
        { left: "75%", top: "72%" },
        { left: "42%", top: "10%" },
        { left: "42%", top: "72%" },
        { left: "84%", top: "42%" }
    ];

    const presentPositions = [
        { left: "15%", top: "18%" },
        { left: "65%", top: "15%" },
        { left: "35%", top: "65%" },
        { left: "75%", top: "65%" }
    ];

    function playGameSound(name) {
        if (typeof playSound === "function") {
            playSound(name);
        }
    }

    function updateStats() {
        $("elfRound").textContent = round + "/5";
        $("elfLives").textContent =
            "❤️".repeat(lives) + "🖤".repeat(3 - lives);
        $("elfTimer").textContent = timeLeft;
        $("elfProgress").style.width =
            ((round - 1) * 20) + "%";
    }

    function clearClones() {
        fakeElves.forEach(el => el.remove());
        fakeElves = [];
    }

    function clearPresents() {
        presents.forEach(p => p.remove());
        presents = [];
    }

    function randomPosition(element) {
        const maxX = Math.max(
            0, playground.clientWidth - element.offsetWidth
        );

        const maxY = Math.max(
            0, playground.clientHeight - element.offsetHeight
        );

        element.style.left = Math.random() * maxX + "px";
        element.style.top = Math.random() * maxY + "px";
    }

    function moveElf() {
        if (!gameActive) return;

        randomPosition(elf);

        playground.classList.remove("elf-shake");
        void playground.offsetWidth;
        playground.classList.add("elf-shake");

        $("elfMessage").textContent =
            round === 5
                ? "SANTA'S ELF IS LAUGHING AT YOU! 😈"
                : "HAHA! YOU MISSED ME!";
    }

    function createClones() {
        clearClones();

        if (![2, 4, 5].includes(round)) return;

        const count = round === 5 ? 7 : 4;

        for (let i = 0; i < count; i++) {
            const clone = document.createElement("button");

            clone.type = "button";
            clone.className = "fake-elf";
            clone.textContent = fakeCharacters[i % 4];

            Object.assign(clone.style, {
                position: "absolute",
                display: "block",
                zIndex: "5",
                width: "65px",
                height: "65px",
                fontSize: "42px",
                background: "transparent",
                border: "none",
                padding: "0",
                cursor: "pointer",
                transform: "translate(-50%, -50%)"
            });

            clone.style.left = clonePositions[i].left;
            clone.style.top = clonePositions[i].top;

            clone.addEventListener("click", () => {
                if (!gameActive) return;

                clicks++;
                misses++;

                $("elfMessage").textContent =
                    "WRONG CHARACTER! SANTA TOOK ONE LIFE! 😈";

                playGameSound("error");
                loseLife();
            });

            playground.appendChild(clone);
            fakeElves.push(clone);
        }
    }

    function createPresents() {
        clearPresents();

        if (round !== 3) return;

        presentPositions.forEach((position, index) => {
            const present = document.createElement("button");

            present.type = "button";
            present.className = "elf-present";
            present.textContent = "🎁";
            present.setAttribute(
                "aria-label", "Suspicious present " + (index + 1)
            );

            Object.assign(present.style, {
                position: "absolute",
                left: position.left,
                top: position.top,
                transform: "translate(-50%, -50%)",
                fontSize: "55px",
                zIndex: "6",
                cursor: "pointer",
                background: "transparent",
                border: "none"
            });

            present.addEventListener("click", () => {
                if (!gameActive) return;

                clicks++;
                misses++;

                present.textContent = "📦";
                present.disabled = true;

                $("elfMessage").textContent =
                    "WRONG PRESENT! THE ELF ISN'T HERE! 😈";

                playGameSound("error");
                loseLife();
            });

            playground.appendChild(present);
            presents.push(present);
        });
    }

    function startTimer() {
        clearInterval(timer);

        timer = setInterval(() => {
            if (!gameActive) return;

            timeLeft--;
            $("elfTimer").textContent = timeLeft;

            if (timeLeft <= 0) {
                loseLife();
            }
        }, 1000);
    }

    function startRound() {
        gameActive = true;
        roundHits = 0;
        timeLeft = round === 5 ? 20 : 30;

        $("elfInstruction").textContent =
            instructions[round - 1];

        $("elfMessage").textContent =
            "Santa is watching you...";

        $("elfProgress").style.width =
            ((round - 1) * 20) + "%";

        if (fakeWinButton) {
            fakeWinButton.style.display =
                round === 4 ? "inline-block" : "none";

            fakeWinButton.textContent = "🎁 CLAIM YOUR PRIZE";
        }

        clearClones();
        clearPresents();

        elf.textContent = "🧝";
        elf.style.display = "block";

        randomPosition(elf);
        createClones();
        createPresents();

        if (round === 3) {
            $("elfMessage").textContent =
                "THE ELF IS HIDING BEHIND THE PRESENTS! 🎁";
        }

        updateStats();
        startTimer();
    }

    function loseLife() {
        if (!gameActive) return;

        gameActive = false;
        clearInterval(timer);

        lives--;
        updateStats();

        if (lives <= 0) {
            endGame(false);
            return;
        }

        $("elfMessage").textContent =
            "SANTA TOOK ONE OF YOUR LIVES!";

        setTimeout(() => {
            startRound();
        }, 1000);
    }

    function completeRound() {
        if (!gameActive) return;

        gameActive = false;
        clearInterval(timer);

        clearClones();
        clearPresents();

        $("elfProgress").style.width =
            (round * 20) + "%";

        $("elfMessage").textContent =
            "ROUND COMPLETED! 🎄";

        playGameSound("gift");

        if (round === 5) {
            endGame(true);
            return;
        }

        setTimeout(() => {
            round++;
            startRound();
        }, 1300);
    }

    function endGame(won) {
        gameActive = false;
        clearInterval(timer);

        clearClones();
        clearPresents();

        playGameSound(won ? "secret" : "error");

        gameArea.style.display = "none";
        resultArea.style.display = "block";

        const elapsed = Math.floor(
            (Date.now() - startTime) / 1000
        );

        const rageScore = Math.min(
            100,
            misses * 8 + clicks * 2 + elapsed
        );
        let winningPrize = "";

if (won) {
    if (availablePrizes.length === 0) {
        availablePrizes = [
            "🎧 Premium Headphones",
            "📱 Mystery Smartphone",
            "📚 A Set of Books",
            "🎂 A Delicious Cake",
            "⌚ A Smart Watch",
            "🎮 A Gaming Surprise",
            "🎁 A Mystery Gift"
        ];
    }

    const prizeIndex = Math.floor(
        Math.random() * availablePrizes.length
    );

    winningPrize = availablePrizes.splice(prizeIndex, 1)[0];
}

        let rating = "CALM CHRISTMAS";

        if (rageScore >= 30) rating = "GETTING ANNOYED";
        if (rageScore >= 60) rating = "PATIENCE DESTROYED";
        if (rageScore >= 85) rating = "SANTA HAS BROKEN YOU";

        $("elfResultTitle").textContent = won
            ? "YOU CAUGHT THE ELF! 🎄🏆"
            : "THE ELF DEFEATED YOU! 😈";

        restartButton.textContent = won
            ? "PLAY AGAIN"
            : "TRY AGAIN, HUMAN!";

        $("elfResultMessage").innerHTML = `
    <strong>YOUR RAGE REPORT</strong><br><br>

    Total clicks: ${clicks}<br>
    Wrong clicks: ${misses}<br>
    Time taken: ${elapsed} seconds<br>
    Rounds completed: ${won ? 5 : round}/5<br>
    Lives remaining: ${lives}<br><br>

    <strong>RAGE SCORE: ${rageScore}/100</strong><br>
    <strong>${rating}</strong>

   <div class="prize-reveal">
    <div class="prize-confetti">✨ 🎊 ✨</div>

   <div class="prize-gift">
    <div class="prize-gift-bow"></div>

    <div class="prize-gift-lid"></div>

    <div class="prize-gift-body">
        <div class="prize-gift-ribbon"></div>
    </div>
</div>

    <div class="prize-name">
        ${winningPrize}
    </div>

    <div class="prize-confetti">🎉 🎄 🎉</div>
</div>
`;

        window.naughtyElfResult = {
            won,
            clicks,
            misses,
            elapsed,
            rageScore,
            roundsCompleted: won ? 5 : round,
            lives
        };

        console.log(
            "NAUGHTY ELF FINAL RESULT:",
            window.naughtyElfResult
        );
    }

    function startGame() {
        clearInterval(timer);
        clearClones();
        clearPresents();

        round = 1;
        lives = 3;
        timeLeft = 30;
        clicks = 0;
        misses = 0;
        roundHits = 0;
        startTime = Date.now();

        window.naughtyElfResult = null;

        startButton.style.display = "none";
        resultArea.style.display = "none";
        gameArea.style.display = "block";

        startRound();
    }

    elf.addEventListener("click", () => {
        if (!gameActive) return;

        clicks++;
        roundHits++;

        if (roundHits >= targets[round - 1]) {
            completeRound();
            return;
        }

        $("elfMessage").textContent =
            "TOO SLOW! TRY AGAIN!";

        moveElf();
    });

    if (fakeWinButton) {
        fakeWinButton.addEventListener("click", () => {
            if (!gameActive || round !== 4) return;

            clicks++;
            misses++;

            $("elfMessage").textContent =
                "HAHA! YOU THOUGHT YOU WON! 😈";

            fakeWinButton.textContent =
                "TRY AGAIN, HUMAN!";

            playGameSound("error");
        });
    }

    startButton.addEventListener("click", startGame);

    restartButton.addEventListener("click", () => {
        clearInterval(timer);
        gameActive = false;

        clearClones();
        clearPresents();

        resultArea.style.display = "none";
        gameArea.style.display = "none";
        startButton.style.display = "inline-block";
    });

    if (getComputedStyle(playground).position === "static") {
        playground.style.position = "relative";
    }

});


