// Global variables
let TOTAL = 25 * 60; // Default: 25 minutes
let remaining = TOTAL;
let interval = null;

function toggleTimer() {
    interval = setInterval(() => {
        remaining--;
        document.getElementById('time').textContent = formatTime(remaining);
        if (remaining <= 0) {
            clearInterval(interval);
        }
    }, 1000);
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function resetTimer() {
    clearInterval(interval);
    remaining = TOTAL;
    document.getElementById('time').textContent = formatTime(remaining);
}

function initializeModes() {
    const choice1 = document.getElementById("btn-25");
    const choice2 = document.getElementById("btn-50");
    
    choice1.addEventListener("click", () => {
        TOTAL = 25 * 60;
        resetTimer();
    });
    
    choice2.addEventListener("click", () => {
        TOTAL = 50 * 60;
        resetTimer();
    });
}

function initializeButtons() {
    const startBtn = document.getElementById("btn-start");
    const resetBtn = document.getElementById("btn-reset");
    const skipBtn = document.getElementById("btn-skip");
    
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
        resetTimer();
        clearInterval(interval);
        interval = null;
        startBtn.textContent = "Start";
    });
    
    skipBtn.addEventListener("click", () => {
        clearInterval(interval);
        interval = null;
        remaining = TOTAL;
        startBtn.textContent = "Start";
        document.getElementById('time').textContent = formatTime(remaining);
    });
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById('time').textContent = formatTime(remaining);
    initializeModes();
    initializeButtons();
});