
// SANTA'S BROKEN PORTAL
// Extra annoying interactions

// RANDOM CHRISTMAS POPUP

const popupMessages = [
    "🎅 Santa is watching you.",
    "🎄 Christmas system update available.",
    "🦌 Rudolph has disconnected.",
    "🎁 Your gift is being delayed.",
    "⚠️ An elf has reported a technical issue."
];


// Add random snowflakes

const snowContainer = document.getElementById("snowContainer");

function createSnow() {

    const snowflake = document.createElement("span");

    snowflake.textContent = "❄";

    snowflake.style.position = "fixed";
    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.top = "-20px";
    snowflake.style.color = "white";
    snowflake.style.opacity = Math.random() * 0.7 + 0.2;
    snowflake.style.fontSize = Math.random() * 12 + 8 + "px";
    snowflake.style.pointerEvents = "none";
    snowflake.style.zIndex = "5";

    snowContainer.appendChild(snowflake);

    const duration = Math.random() * 5000 + 5000;

    const animation = snowflake.animate(
        [
            {
                transform: "translateY(0px) rotate(0deg)"
            },
            {
                transform: `translateY(${window.innerHeight + 50}px) rotate(360deg)`
            }
        ],
        {
            duration: duration,
            easing: "linear"
        }
    );

    animation.onfinish = () => {
        snowflake.remove();
    };

}

setInterval(createSnow, 250);


// RAGE WHEN CLICKING THE MAIN BUTTON REPEATEDLY

let totalClicks = 0;

document.addEventListener("click", (event) => {

    if (
        event.target.closest(".claim-btn") ||
        event.target.closest(".system-btn")
    ) {

        totalClicks++;

        console.log("Total rage clicks:", totalClicks);

        if (totalClicks === 5) {

            setTimeout(() => {
                alert("🎅 SANTA: You have clicked enough. PLEASE.");
            }, 500);

        }

        if (totalClicks === 10) {

            setTimeout(() => {
                alert("💀 SANTA HAS LEFT THE BUILDING.");
            }, 500);

        }

    }

});


// RANDOM POPUP MESSAGE EVERY 35 SECONDS

setInterval(() => {

    const randomMessage =
        popupMessages[
            Math.floor(Math.random() * popupMessages.length)
        ];

    console.log("North Pole Notification:", randomMessage);

}, 35000);

// IMPOSSIBLE CHRISTMAS BUTTON

const impossibleButton = document.getElementById("claimBtn");

let dodgeCount = 0;

impossibleButton.addEventListener("pointerenter", () => {

    if (dodgeCount < 4) {

        dodgeCount++;

        updateRage();

        const moveX = (Math.random() - 0.5) * 180;
        const moveY = (Math.random() - 0.5) * 100;

        impossibleButton.style.transform =
            `translate(${moveX}px, ${moveY}px)`;

        const messages = [
            "TOO SLOW! 🎅",
            "CATCH ME!",
            "NOT TODAY!",
            "SANTA SAYS NO!"
        ];

        impossibleButton.innerHTML =
            messages[dodgeCount - 1] + " 🎁";

    } else {

        impossibleButton.style.transform = "none";

        impossibleButton.innerHTML =
            "FINE! CLAIM YOUR GIFT 🎁";

    }

});

// CHRISTMAS COMPUTER MALFUNCTION

const computerWindow =
    document.getElementById("computerWindow");

const computerMessage =
    document.getElementById("computerMessage");

const errorMessages = [

    "Santa has accidentally deleted the gift database.",

    "Rudolph has disconnected from the Christmas server.",

    "Too many elves are using the computer.",

    "Christmas.exe cannot find Christmas.",

    "Santa forgot his computer password again."

];


// Show computer error

function showComputerError() {

    const randomIndex = Math.floor(
        Math.random() * errorMessages.length
    );

    computerMessage.textContent =
        errorMessages[randomIndex];

    computerWindow.classList.add("show");

}


// Close computer window

document.getElementById("closeComputer")
.addEventListener("click", () => {

    computerWindow.classList.remove("show");

    updateRage();

});


// Restart computer

document.getElementById("restartComputer")
.addEventListener("click", () => {

    updateRage();

    computerMessage.textContent =
        "RESTARTING... Please wait while Santa fixes everything.";

    setTimeout(() => {

        computerMessage.textContent =
            "RESTART FAILED! Santa has made things worse. 💀";

    }, 1500);

});


// Ignore error

document.getElementById("ignoreError")
.addEventListener("click", () => {

    updateRage();

    computerWindow.classList.remove("show");

    alert("Santa: You cannot just ignore Christmas problems!");

});


// Show the first computer error after 20 seconds

setTimeout(showComputerError, 20000);

// DRAGGABLE COMPUTER WINDOW

const dragWindow =
    document.getElementById("computerWindow");

const dragBar =
    document.getElementById("windowTitlebar");

let dragging = false;

let dragOffsetX = 0;
let dragOffsetY = 0;

dragBar.addEventListener("pointerdown", (event) => {

    if (event.target.closest("button")) return;

    dragging = true;

    const rect = dragWindow.getBoundingClientRect();

    dragOffsetX = event.clientX - rect.left;
    dragOffsetY = event.clientY - rect.top;

    dragBar.setPointerCapture(event.pointerId);

});

dragBar.addEventListener("pointermove", (event) => {

    if (!dragging) return;

    const maxX = window.innerWidth - dragWindow.offsetWidth;
    const maxY = window.innerHeight - dragWindow.offsetHeight;

    const newX = Math.max(
        0,
        Math.min(event.clientX - dragOffsetX, maxX)
    );

    const newY = Math.max(
        0,
        Math.min(event.clientY - dragOffsetY, maxY)
    );

    dragWindow.style.left = newX + "px";
    dragWindow.style.top = newY + "px";

    dragWindow.style.transform = "none";

});

dragBar.addEventListener("pointerup", () => {
    dragging = false;
});

dragBar.addEventListener("pointercancel", () => {
    dragging = false;
});

// SANTA'S DESKTOP APPLICATIONS

function openDesktopApp(id) {

    document.getElementById(id).classList.add("show");

}

function closeDesktopApp(id) {

    document.getElementById(id).classList.remove("show");

}


// OPEN APPLICATIONS

document.getElementById("openAntivirus").addEventListener(
    "click", () => openDesktopApp("antivirusWindow")
);

document.getElementById("openDatabase").addEventListener(
    "click", () => openDesktopApp("databaseWindow")
);

document.getElementById("openRecycle").addEventListener(
    "click", () => openDesktopApp("recycleWindow")
);

document.getElementById("openSettings").addEventListener(
    "click", () => openDesktopApp("settingsWindow")
);

document.getElementById("openChristmas").addEventListener(
    "click", () => showComputerError()
);


// CLOSE APPLICATIONS

document.querySelectorAll(".app-close").forEach(button => {

    button.addEventListener("click", () => {

        closeDesktopApp(button.dataset.close);

    });

});


// ANTIVIRUS SCANNER

let scanRunning = false;

document.getElementById("startScan").addEventListener(
    "click", () => {

        if (scanRunning) return;

        scanRunning = true;

        const progressBar =
            document.getElementById("scanProgress");

        const percentage =
            document.getElementById("scanPercentage");

        const message =
            document.getElementById("antivirusMessage");

        let progress = 0;

        message.textContent = "Scanning Christmas files...";

        const scan = setInterval(() => {

            progress += 10;

            progressBar.style.width = progress + "%";

            percentage.textContent = progress + "%";

            if (progress === 30) {
                message.textContent =
                    "Checking Santa's computer...";
            }

            if (progress === 60) {
                message.textContent =
                    "Scanning suspicious elf activity...";
            }

            if (progress === 90) {
                message.textContent =
                    "Searching for Christmas viruses...";
            }

            if (progress >= 100) {

                clearInterval(scan);

                message.textContent =
                    "THREAT DETECTED: SANTA HIMSELF! 🎅";

                percentage.textContent = "VIRUS FOUND!";

                scanRunning = false;

            }

        }, 350);

    }
);


// GIFT DATABASE RECOVERY

document.getElementById("recoverDatabase").addEventListener(
    "click", () => {

        const message =
            document.getElementById("databaseMessage");

        message.textContent =
            "ERROR 404: The gifts have disappeared. Santa is investigating.";

        updateRage();

    }
);


// RECYCLE BIN

document.getElementById("restoreChristmas").addEventListener(
    "click", () => {

        document.getElementById("restoreMessage").textContent =
            "RESTORE FAILED: Christmas is already in the recycle bin. 💀";

        updateRage();

    }
);


// SYSTEM SETTINGS

document.getElementById("fixSettings").addEventListener(
    "click", () => {

        document.getElementById("settingsMessage").textContent =
            "ERROR: Even Santa cannot fix these settings.";

        updateRage();

    }
);

// =====================================
// MYSTERY CHRISTMAS GIFT CHALLENGE
// =====================================

const giftBoxes = document.querySelectorAll(".gift-box");

const attemptsDisplay =
    document.getElementById("attemptsLeft");

const giftFeedback =
    document.getElementById("giftFeedback");

const giftReveal =
    document.getElementById("giftReveal");

let attempts = 3;

let giftFound = false;


// WRONG GIFT MESSAGES

const wrongMessages = [

    "💀 WRONG BOX! Santa is disappointed.",

    "🎅 Not this one! Even the elves knew that.",

    "😭 Santa says you need better detective skills."

];


// CLICKING THE GIFT BOXES

giftBoxes.forEach(box => {

    box.addEventListener("click", () => {

        if (giftFound || box.disabled) return;

        const selectedGift = box.dataset.gift;

        // CORRECT GIFT

        if (selectedGift === "gold") {

            giftFound = true;
            playSound("gift");
            

            box.classList.add("correct");

            box.querySelector(".gift-status").textContent =
                "UNLOCKED!";

            giftFeedback.textContent =
                "🎉 WAIT... YOU ACTUALLY FOUND IT!";

            document.getElementById("finalGiftMessage")
                .textContent =
                "You defeated Santa's broken system and found the golden Christmas gift!";

            setTimeout(() => {

    giftReveal.classList.add("show");

    launchChristmasConfetti();
    playSound("celebration");

}, 1000);
        }

        // WRONG GIFT

        else {

            attempts--;
            playSound("error");

            attemptsDisplay.textContent = attempts;

            box.classList.add("wrong");

            box.disabled = true;

            box.querySelector(".gift-status").textContent =
                "WRONG!";

            box.querySelector(".gift-clue").textContent =
                "Santa says: Better luck next time!";

            giftFeedback.textContent =
                wrongMessages[3 - attempts - 1] ||
                "🎅 Santa is questioning your decisions.";

            if (typeof updateRage === "function") {
                updateRage();
            }

            if (attempts === 1) {

                giftFeedback.textContent =
                    "⚠️ FINAL ATTEMPT! Think carefully!";

            }

        }

    });

});


// CLOSE THE FINAL GIFT REVEAL

document.getElementById("closeReveal")
.addEventListener("click", () => {

    giftReveal.classList.remove("show");

    // UNLOCK NAUGHTY ELF CHALLENGE
const naughtyElfSection =
    document.getElementById("naughtyElf");

naughtyElfSection.style.display = "block";

naughtyElfSection.scrollIntoView({
    behavior: "smooth",
    block: "center"
});

});

// =====================================
// CHRISTMAS CONFETTI CELEBRATION
// =====================================

function launchChristmasConfetti() {

    const colours = [
        "#e63946",
        "#e9bd52",
        "#278b50",
        "#ffffff"
    ];

    for (let i = 0; i < 100; i++) {

        const piece = document.createElement("div");

        piece.style.position = "fixed";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.top = "-15px";

        piece.style.width = "9px";
        piece.style.height = "13px";

        piece.style.background =
            colours[Math.floor(Math.random() * colours.length)];

        piece.style.zIndex = "700";
        piece.style.pointerEvents = "none";

        document.body.appendChild(piece);

        const animation = piece.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform:
                        `translateY(${window.innerHeight + 50}px)
                         translateX(${Math.random() * 200 - 100}px)
                         rotate(${Math.random() * 900}deg)`,
                    opacity: 0.8
                }
            ],
            {
                duration: Math.random() * 2500 + 2000,
                easing: "ease-in"
            }
        );

        animation.onfinish = () => piece.remove();

    }

}

// PERSONAL CHRISTMAS GREETING

const visitorName =
    document.getElementById("visitorName");

const personalGreeting =
    document.getElementById("personalGreeting");

visitorName.addEventListener("input", () => {

    const name = visitorName.value.trim();

    if (name.length > 0) {

        personalGreeting.textContent =
            `MERRY CHRISTMAS, ${name.toUpperCase()}!`;

    } else {

        personalGreeting.textContent =
            "MERRY CHRISTMAS!";

    }

});

// SECRET SANTA EASTER EGG

const santaLogo = document.querySelector(".logo");

let santaClicks = 0;
let secretUnlocked = false;

santaLogo.addEventListener("click", (event) => {

    if (secretUnlocked) return;

    santaClicks++;

    if (santaClicks >= 5) {

        secretUnlocked = true;

        event.preventDefault();

        alert(
            "🎅 SECRET UNLOCKED!\n\n" +
            "You discovered Santa's secret message!\n\n" +
            "The real Christmas gift is...\n" +
            "THE FRIENDS AND MEMORIES YOU MAKE. ❤️\n\n" +
            "Merry Christmas, Detective!"
        );

    }

});

// ==========================================
// SANTA'S ULTIMATE RAGE SCORING SYSTEM
// ==========================================

let ragePoints = 0;

function addRagePoints(points) {

    ragePoints += points;

    console.log(
        "Santa's Rage Score:",
        ragePoints
    );

}


// Track frustrating interactions

document.addEventListener("click", (event) => {

    const frustratingElement = event.target.closest(
        ".claim-btn, .system-btn, .gift-box, " +
        ".desktop-icon, .nav-links a, " +
        ".cookie-buttons button, .close-cookie, " +
        ".window-buttons button, .app-content button"
    );

    if (frustratingElement) {

        addRagePoints(5);

    }

});


// FINAL RAGE REPORT

const rageReportModal =
    document.getElementById("rageReportModal");

document.getElementById("viewRageReport")
.addEventListener("click", () => {

    // ADD NAUGHTY ELF SCORE TO THE FINAL RAGE REPORT
const elfResult = window.naughtyElfResult;

let finalCombinedScore = ragePoints;

if (elfResult) {
    finalCombinedScore = Math.min(
        200,
        ragePoints + elfResult.rageScore
    );
}

document.getElementById("finalRageScore")
    .textContent = finalCombinedScore;

    let rank;
    let comment;

    if (finalCombinedScore < 30) {

        rank = "CHRISTMAS CALM";

        comment =
            "Santa is impressed. You have extraordinary patience.";

    }

    else if (finalCombinedScore < 80) {

        rank = "MILDLY IRRITATED";

        comment =
            "The elves have noticed your frustration.";

    }

    else if (finalCombinedScore < 150) {

        rank = "NORTH POLE MENACE";

        comment =
            "Santa has personally requested that you leave.";

    }

    else {

        rank = "CERTIFIED RAGE CLICKER";

        comment =
            "CONGRATULATIONS! You have officially broken Santa.";

    }

    document.getElementById("rageRank")
        .textContent = rank;

    document.getElementById("rageComment")
        .textContent = comment;

    rageReportModal.classList.add("show");

});


// CLOSE REPORT

document.getElementById("closeRageReport")
.addEventListener("click", () => {

    rageReportModal.classList.remove("show");

});


// ESCAPE USING ESCAPE KEY

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        rageReportModal.classList.remove("show");

    }

});

// ==========================================
// CONFUSING NORTH POLE NAVIGATION
// ==========================================

let navigationTimer;

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", (event) => {

        event.preventDefault();

        const destination = link.getAttribute("href");

        const toast =
            document.getElementById("northPoleToast");

        const navigationToastMessage =
    document.getElementById("toastMessage");

        if (toast && toastMessage) {

            toastMessage.textContent =
                "🧭 North Pole GPS is recalculating your destination...";

            toast.classList.add("show");

        }

        addRagePoints(10);

        clearTimeout(navigationTimer);

        navigationTimer = setTimeout(() => {

            if (toast) {
                toast.classList.remove("show");
            }

            const target =
                document.querySelector(destination);

            if (target) {

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        }, 1200);

    });

});

// ==========================================
// THE NEVER-ENDING COOKIE PROBLEM
// ==========================================

const returningCookie =
    document.getElementById("cookiePopup");

let cookieReturnCount = 0;

const cookieReturnTimer = setInterval(() => {

    if (
        returningCookie.style.display === "none" &&
        cookieReturnCount < 2
    ) {

        cookieReturnCount++;

        returningCookie.style.display = "block";

        addRagePoints(10);

        const cookieHeading =
            returningCookie.querySelector("h3");

        const cookieText =
            returningCookie.querySelector("p");

        if (cookieHeading && cookieText) {

            cookieHeading.textContent =
                "YOU AGAIN?! 🍪";

            cookieText.textContent =
                "Santa has reconsidered your cookie preferences. Please confirm again.";

        }

    }

    if (cookieReturnCount >= 2) {

        clearInterval(cookieReturnTimer);

    }

}, 22000);

// ==========================================
// SECRET SANTA KEYBOARD DISCOVERY
// ==========================================

let secretSequence = "";
let secretSantaUnlocked = false;

const secretSantaModal =
    document.getElementById("secretSantaModal");

document.addEventListener("keydown", (event) => {

    // Don't activate while typing into an input field
    if (event.target.matches("input, textarea")) return;

    if (secretSantaUnlocked) return;

    if (event.key.length !== 1) return;

    secretSequence += event.key.toUpperCase();

    secretSequence = secretSequence.slice(-5);

    if (secretSequence === "SANTA") {

        secretSantaUnlocked = true;

        secretSantaModal.classList.add("show");
        playSound("secret");

        if (typeof addRagePoints === "function") {
            addRagePoints(25);
        }

    }

});


// ==========================================
// SECRET PASSWORD CHALLENGE
// ==========================================

const secretPassword =
    document.getElementById("secretPassword");

const secretResult =
    document.getElementById("secretResult");

document.getElementById("submitSecret")
.addEventListener("click", () => {

    const answer = secretPassword.value
        .trim()
        .toUpperCase()
        .replace(/\s+/g, " ");

    if (answer === "MERRY CHRISTMAS") {

        secretResult.textContent =
            "🎉 ACCESS GRANTED! YOU ARE AN HONORARY ELF!";

        secretResult.style.color = "#8de6a0";

        document.querySelector(".secret-santa-card h2")
            .textContent = "WELCOME TO THE NORTH POLE!";

        secretPassword.disabled = true;

        document.getElementById("submitSecret").disabled = true;

        if (typeof addRagePoints === "function") {
            addRagePoints(50);
        }

    } else {

        secretResult.textContent =
            "❌ WRONG PASSWORD! Santa is disappointed.";

        secretResult.style.color = "#ff8585";

    }

});


// CLOSE SECRET MODE

document.getElementById("closeSecretSanta")
.addEventListener("click", () => {

    secretSantaModal.classList.remove("show");

});
