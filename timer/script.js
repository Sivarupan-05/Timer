let twenty = document.getElementById("twentySecondsBtn");
let thirty = document.getElementById("thirtySecondsBtn");
let forty = document.getElementById("fortySecondsBtn");
let one = document.getElementById("oneMinuteBtn");
let timer = document.getElementById("timerText");

let uniqueId;

// 🔥 Reusable function (clean code)
function startTimer(seconds) {

    clearInterval(uniqueId); // stop previous timer

    let start = seconds;

    uniqueId = setInterval(function () {

        timer.textContent = start + " seconds left";

        if (start === 0) {
            clearInterval(uniqueId);
            timer.textContent = "Your moment is complete";
        }

        start--;

    }, 1000);
}

// Button events
twenty.onclick = function () {
    startTimer(20);
};

thirty.onclick = function () {
    startTimer(30);
};

forty.onclick = function () {
    startTimer(40);
};

one.onclick = function () {
    startTimer(60);
};