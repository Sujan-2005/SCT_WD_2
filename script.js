// DOM Elements
const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');
const millisecondsDisplay = document.getElementById('milliseconds');
const startStopBtn = document.getElementById('startStopBtn');
const lapResetBtn = document.getElementById('lapResetBtn');
const lapsList = document.getElementById('lapsList');

// Variables
let startTime = 0;
let updatedTime = 0;
let difference = 0;
let timerInterval = null;
let running = false;
let lapNumber = 1;
let lastLapTime = 0;

// Format time
function formatTime(ms) {
    const date = new Date(ms);
    const minutes = date.getUTCMinutes().toString().padStart(2, '0');
    const seconds = date.getUTCSeconds().toString().padStart(2, '0');
    const milliseconds = Math.floor(date.getUTCMilliseconds() / 10).toString().padStart(2, '0');
    return { minutes, seconds, milliseconds };
}

// Update display
function updateDisplay(ms) {
    const { minutes, seconds, milliseconds } = formatTime(ms);
    minutesDisplay.textContent = minutes;
    secondsDisplay.textContent = seconds;
    millisecondsDisplay.textContent = milliseconds;
}

// Start / Pause Timer
function startStop() {
    if (!running) {
        // Start Timer
        startTime = Date.now() - difference;
        timerInterval = requestAnimationFrame(updateTime);
        running = true;
        
        startStopBtn.textContent = 'Stop';
        startStopBtn.classList.add('running');
        lapResetBtn.textContent = 'Lap';
        lapResetBtn.disabled = false;
    } else {
        // Pause Timer
        cancelAnimationFrame(timerInterval);
        running = false;
        
        startStopBtn.textContent = 'Start';
        startStopBtn.classList.remove('running');
        lapResetBtn.textContent = 'Reset';
    }
}

// Update time loop
function updateTime() {
    updatedTime = Date.now();
    difference = updatedTime - startTime;
    updateDisplay(difference);
    timerInterval = requestAnimationFrame(updateTime);
}

// Lap / Reset Timer
function lapReset() {
    if (!running && difference === 0) return; // Do nothing if initial state

    if (running) {
        // Record Lap
        recordLap();
    } else {
        // Reset Timer
        resetTimer();
    }
}

function recordLap() {
    const currentLapTime = difference - lastLapTime;
    const totalLapTime = difference;
    
    const lapTotalFormatted = formatTime(totalLapTime);
    const lapCurrentFormatted = formatTime(currentLapTime);

    const li = document.createElement('li');
    li.classList.add('lap-item');
    li.innerHTML = `
        <span>Lap ${lapNumber}</span>
        <span>${lapCurrentFormatted.minutes}:${lapCurrentFormatted.seconds}.${lapCurrentFormatted.milliseconds}</span>
        <span>${lapTotalFormatted.minutes}:${lapTotalFormatted.seconds}.${lapTotalFormatted.milliseconds}</span>
    `;
    
    // Insert at the top
    lapsList.insertBefore(li, lapsList.firstChild);
    
    lastLapTime = difference;
    lapNumber++;
}

function resetTimer() {
    difference = 0;
    lastLapTime = 0;
    lapNumber = 1;
    running = false;
    updateDisplay(0);
    lapsList.innerHTML = '';
    lapResetBtn.disabled = true;
    lapResetBtn.textContent = 'Lap';
}

// Event Listeners
startStopBtn.addEventListener('click', startStop);
lapResetBtn.addEventListener('click', lapReset);

// Initialization
updateDisplay(0);
lapResetBtn.disabled = true;
