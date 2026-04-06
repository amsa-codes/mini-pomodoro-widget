// Global variables
let focusTime = 25 * 60; // Default: 25 minutes
let breakTime = 5 * 60; // Default: 5 minutes
let remaining = focusTime;
let interval = null;
let isBreak = false;

function toggleTimer() {
    interval = setInterval(() => {
        remaining--;
        document.getElementById('time').textContent = formatTime(remaining);
        if (remaining <= 0) {
            clearInterval(interval);
            switchPhase(); // Automatically switch to the next phase
        }
    }, 1000);
}

function switchPhase() {
    isBreak = !isBreak;
    const phaseLabel = document.getElementById('phase-label');
    
    if (isBreak) {
        phaseLabel.textContent = "Break";
        remaining = breakTime;
    } else {
        phaseLabel.textContent = "Focus";
        remaining = focusTime;
    }
    
    document.getElementById('time').textContent = formatTime(remaining);
    // Automatically start the next phase
    toggleTimer();
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function resetTimer() {
    clearInterval(interval);
    isBreak = false;
    remaining = focusTime;
    document.getElementById('phase-label').textContent = "Focus";
    document.getElementById('time').textContent = formatTime(remaining);
}

function initializeModes() {
    const choice1 = document.getElementById("btn-25");
    const choice2 = document.getElementById("btn-50");
    
    choice1.addEventListener("click", () => {
        focusTime = 25 * 60;
        breakTime = 5 * 60;
        resetTimer();
    });
    
    choice2.addEventListener("click", () => {
        focusTime = 50 * 60;
        breakTime = 10 * 60;
        resetTimer();
    });
}

function initializeButtons() {
    const startBtn = document.getElementById("btn-start");
    const resetBtn = document.getElementById("btn-reset");
    
    startBtn.addEventListener("click", () => {
        if (!interval) {
            toggleTimer();
            startBtn.textContent = "Pause";
        } else {
            clearInterval(interval);
            interval = null;
            startBtn.textContent = "Start";
        }
    });
    
    resetBtn.addEventListener("click", () => {
        clearInterval(interval);
        interval = null;
        resetTimer();
        startBtn.textContent = "Start";
    });
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById('time').textContent = formatTime(remaining);
    initializeModes();
    initializeButtons();
});