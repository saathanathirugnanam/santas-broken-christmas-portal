
// SANTA'S BROKEN PORTAL
// Main website functionality

const patienceFill = document.getElementById("patienceFill");
const patienceValue = document.getElementById("patienceValue");
const patienceMessage = document.getElementById("patienceMessage");
const rageLevel = document.getElementById("rageLevel");

let rage = 10;

function updateRage() {

    rage = Math.min(rage + 10, 100);

    patienceFill.style.width = rage + "%";
    patienceValue.textContent = rage + "%";

    if (rage < 30) {
        patienceMessage.textContent =
            "Santa is still calm... for now.";
        rageLevel.textContent = "LOW";
        rageLevel.style.color = "#5ed27c";
    }

    else if (rage < 60) {
        patienceMessage.textContent =
            "Santa is getting a little annoyed.";
        rageLevel.textContent = "MEDIUM";
        rageLevel.style.color = "#e9bd52";
    }

    else if (rage < 90) {
        patienceMessage.textContent =
            "SANTA IS LOSING HIS PATIENCE!";
        rageLevel.textContent = "HIGH";
        rageLevel.style.color = "#ed8141";
    }

    else {
        patienceMessage.textContent =
            "SANTA HAS HAD ENOUGH!";
        rageLevel.textContent = "MAXIMUM 🔥";
        rageLevel.style.color = "#ff4444";
    }
}


// COOKIE POPUP

const cookiePopup = document.getElementById("cookiePopup");

function closeCookie(message) {

    cookiePopup.style.display = "none";

    alert(message);
}

document.getElementById("acceptOne").addEventListener("click", () => {
    closeCookie("Cookies accepted. Santa has eaten them. 🍪");
});

document.getElementById("acceptTwo").addEventListener("click", () => {
    closeCookie("You accepted twice. Santa is very happy.");
});

document.getElementById("maybeLater").addEventListener("click", () => {
    closeCookie("There is no later. Christmas is now. 🎅");
});

document.getElementById("closeCookie").addEventListener("click", () => {
    closeCookie("You cannot escape Christmas that easily!");
});


// FAKE LOADING SCREEN

const claimBtn = document.getElementById("claimBtn");
const loadingModal = document.getElementById("loadingModal");
const loadingProgress = document.getElementById("loadingProgress");
const loadingPercentage = document.getElementById("loadingPercentage");
const loadingMessage = document.getElementById("loadingMessage");

claimBtn.addEventListener("click", () => {

    updateRage();

    loadingModal.classList.add("show");

    let progress = 0;

    const messages = [
        "Checking gift availability...",
        "Contacting Santa...",
        "Searching the North Pole...",
        "Asking the elves...",
        "Santa is thinking...",
        "Something is definitely wrong..."
    ];

    loadingMessage.textContent = messages[0];
    loadingProgress.style.width = "0%";
    loadingPercentage.textContent = "0%";

    const loadingInterval = setInterval(() => {

        progress += 10;

        loadingProgress.style.width = progress + "%";
        loadingPercentage.textContent = progress + "%";

        if (progress === 30) {
            loadingMessage.textContent = messages[1];
        }

        if (progress === 50) {
            loadingMessage.textContent = messages[2];
        }

        if (progress === 70) {
            loadingMessage.textContent = messages[3];
        }

        if (progress === 90) {
            loadingMessage.textContent = messages[4];
        }

        if (progress >= 100) {

            clearInterval(loadingInterval);

            loadingMessage.textContent =
                "ERROR: Santa forgot to plug in the computer. 💀";

            loadingPercentage.textContent = "FAILED";

            setTimeout(() => {

                loadingModal.classList.remove("show");

                alert(
                    "🎅 SANTA SAYS: Please try again. He has no idea what happened."
                );

            }, 1800);
        }

    }, 350);

});


// SYSTEM BUTTONS

document.querySelectorAll(".system-btn").forEach((button) => {

    button.addEventListener("click", () => {

        updateRage();

        alert("🚨 SYSTEM ERROR: This department is currently unavailable!");

    });

});



// CHRISTMAS SOUND SYSTEM

let soundEnabled = false;
let audioContext = null;

const soundButton =
    document.getElementById("soundToggle");

soundButton.addEventListener("click", () => {

    soundEnabled = !soundEnabled;

    soundButton.textContent =
        soundEnabled ? "🔊" : "🔇";

    if (soundEnabled && !audioContext) {

        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (AudioContextClass) {
            audioContext = new AudioContextClass();
        }

    }

    if (soundEnabled && audioContext &&
        audioContext.state === "suspended") {

        audioContext.resume();

    }

});

function playChristmasChime() {

    if (!soundEnabled || !audioContext) return;

    const notes = [523.25, 659.25, 783.99];

    notes.forEach((frequency, index) => {

        const oscillator = audioContext.createOscillator();

        const gain = audioContext.createGain();

        oscillator.frequency.value = frequency;
        oscillator.type = "sine";

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        const start = audioContext.currentTime + index * 0.13;

        gain.gain.setValueAtTime(0.001, start);

        gain.gain.exponentialRampToValueAtTime(
            0.12,
            start + 0.03
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            start + 0.35
        );

        oscillator.start(start);
        oscillator.stop(start + 0.4);

    });

}

// RANDOM NORTH POLE NOTIFICATIONS

const northPoleToast =
    document.getElementById("northPoleToast");

const toastMessage =
    document.getElementById("toastMessage");

const surpriseMessages = [

    "🦌 Rudolph has disconnected from the server.",

    "🎁 Your gift has been sent to the wrong address.",

    "🎅 Santa is currently blaming the developers.",

    "⚠️ Christmas.exe has stopped responding.",

    "🧝 An elf has accidentally deleted Christmas.",

    "🍪 Cookie storage is full. Santa needs more cookies.",

    "❄️ Snowfall system is running at 999%."

];

function showNorthPoleAlert() {

    const randomIndex = Math.floor(
        Math.random() * surpriseMessages.length
    );

    toastMessage.textContent =
        surpriseMessages[randomIndex];

    northPoleToast.classList.add("show");

}

document.getElementById("closeToast").addEventListener(
    "click",
    () => {
        northPoleToast.classList.remove("show");
    }
);

// First notification after 12 seconds

setTimeout(showNorthPoleAlert, 12000);

// Further notifications every 30 seconds

setInterval(showNorthPoleAlert, 30000);

// =====================================
// NORTH POLE SYSTEM BOOT SEQUENCE
// =====================================

const startupScreen =
    document.getElementById("startupScreen");

const startupProgress =
    document.getElementById("startupProgress");

const startupPercent =
    document.getElementById("startupPercent");

const startupMessage =
    document.getElementById("startupMessage");

const skipStartup =
    document.getElementById("skipStartup");

let startupValue = 0;
let startupFinished = false;

const startupMessages = [
    "Waking up the elves...",
    "Connecting to Santa's server...",
    "Loading Christmas gifts...",
    "Checking Rudolph's connection...",
    "Preparing Christmas magic...",
    "Christmas portal is ready!"
];

function finishStartup() {

    if (startupFinished) return;

    startupFinished = true;

    clearInterval(startupTimer);

    startupScreen.classList.add("hide");

    setTimeout(() => {
        startupScreen.style.display = "none";
    }, 1100);

}

const startupTimer = setInterval(() => {

    startupValue += 2;

    startupProgress.style.width = startupValue + "%";

    startupPercent.textContent = startupValue + "%";

    if (startupValue === 20) {
        startupMessage.textContent = startupMessages[1];
    }

    if (startupValue === 40) {
        startupMessage.textContent = startupMessages[2];
    }

    if (startupValue === 60) {
        startupMessage.textContent = startupMessages[3];
    }

    if (startupValue === 80) {
        startupMessage.textContent = startupMessages[4];
    }

    if (startupValue >= 100) {

        startupMessage.textContent = startupMessages[5];

        setTimeout(finishStartup, 700);

    }

}, 90);


// Allow visitors to skip the intro

skipStartup.addEventListener("click", finishStartup);
