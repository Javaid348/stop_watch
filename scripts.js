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
        const hours = Math.floor(ms / 3600000);
        const minutes = Math.floor((ms % 3600000) / 60000);
        const seconds = Math.floor((ms % 60000) / 1000);
        const centiseconds = Math.floor((ms % 1000) / 10);

        return (
            String(hours).padStart(2, '0') + ':' +
            String(minutes).padStart(2, '0') + ':' +
            String(seconds).padStart(2, '0') + '.' +
            String(centiseconds).padStart(2, '0')
        );
    }

    function updateTime() {
        elapsedTime = Date.now() - startTime;
        display.textContent = formatTime(elapsedTime);
    }

    function startStopwatch() {
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(updateTime, 10);
        isRunning = true;
        startStopBtn.textContent = 'Pause';
        startStopBtn.classList.add('running');
        lapBtn.disabled = false;
    }

    function pauseStopwatch() {
        clearInterval(timerInterval);
        isRunning = false;
        startStopBtn.textContent = 'Start';
        startStopBtn.classList.remove('running');
        lapBtn.disabled = true;
    }

    function resetStopwatch() {
        clearInterval(timerInterval);
        isRunning = false;
        elapsedTime = 0;
        display.textContent = '00:00:00.00';
        startStopBtn.textContent = 'Start';
        startStopBtn.classList.remove('running');
        lapList.innerHTML = '';
        lapCounter = 0;
        lapBtn.disabled = true;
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