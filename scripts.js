document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const startStopBtn = document.getElementById('startStopBtn');
    const resetBtn = document.getElementById('resetBtn');
    const lapBtn = document.getElementById('lapBtn');
    const lapList = document.getElementById('lapList');

    let startTime;
    let elapsedTime = 0;
    let timerInterval;
    let isRunning = false;
    let lapCounter = 0;

    function formatTime(ms) {
        const totalSeconds = Math.floor(ms / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        const milliseconds = Math.floor((ms % 1000) / 10); // Get two digits for milliseconds

        return (
            String(hours).padStart(2, '0') + ':' +
            String(minutes).padStart(2, '0') + ':' +
            String(seconds).padStart(2, '0') // + '.' +
            // String(milliseconds).padStart(2, '0') // Uncomment for milliseconds display
        );
    }

    function updateTime() {
        elapsedTime = Date.now() - startTime;
        display.textContent = formatTime(elapsedTime);
    }

    function startStopwatch() {
        startTime = Date.now() - elapsedTime; // Adjust startTime if resuming
        timerInterval = setInterval(updateTime, 10); // Update every 10ms for smooth display
        isRunning = true;
        startStopBtn.textContent = 'Pause';
        startStopBtn.classList.remove('start');
        startStopBtn.classList.add('running');
        lapBtn.disabled = false; // Enable lap button when running
    }

    function pauseStopwatch() {
        clearInterval(timerInterval);
        isRunning = false;
        startStopBtn.textContent = 'Start';
        startStopBtn.classList.remove('running');
        startStopBtn.classList.add('start');
        lapBtn.disabled = true; // Disable lap button when paused
    }

    function resetStopwatch() {
        clearInterval(timerInterval);
        isRunning = false;
        elapsedTime = 0;
        display.textContent = '00:00:00';
        startStopBtn.textContent = 'Start';
        startStopBtn.classList.remove('running');
        startStopBtn.classList.add('start');
        lapList.innerHTML = ''; // Clear lap list
        lapCounter = 0;
        lapBtn.disabled = true; // Disable lap button initially
    }

    function recordLap() {
        if (isRunning) {
            lapCounter++;
            const lapTime = formatTime(elapsedTime);
            const listItem = document.createElement('li');
            listItem.innerHTML = `<span>Lap ${lapCounter}:</span> <span>${lapTime}</span>`;
            lapList.prepend(listItem); // Add new laps to the top
        }
    }

    // Event Listeners
    startStopBtn.addEventListener('click', () => {
        if (isRunning) {
            pauseStopwatch();
        } else {
            startStopwatch();
        }
    });

    resetBtn.addEventListener('click', resetStopwatch);
    lapBtn.addEventListener('click', recordLap);

    // Initial state: lap button disabled
    lapBtn.disabled = true;
});