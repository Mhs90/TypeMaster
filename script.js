import sensiLorem  from 'sensible-lorem';

const secondsEl = document.querySelector('.seconds');
const thirtyBtn = document.querySelector('.thirtyBtn');
const fifteenBtn = document.querySelector('.fifteenBtn');
const restartBtn = document.querySelector('.restartBtn');
const inputEl = document.querySelector('textarea');
const textEl = document.querySelector('.text');
const statisticsEl = document.querySelector('.statistics');

let timeInterval;
let time = 30;
let started = false;

textEl.textContent = sensiLorem(8);

const fifteenBtnClickHandler = () => {
    if (started) return;

    fifteenBtn.classList.add('selected');
    thirtyBtn.classList.remove('selected');

    secondsEl.textContent = 15;
    time = 15;
};

const thirtyBtnClickHandler = () => {
    if (started) return;

    thirtyBtn.classList.add('selected');
    fifteenBtn.classList.remove('selected');

    secondsEl.textContent = 30;
    time = 30;
};

fifteenBtn.addEventListener('click', fifteenBtnClickHandler);
thirtyBtn.addEventListener('click', thirtyBtnClickHandler);

const endGame = (completed = false) => {
    clearInterval(timeInterval);
    timeInterval = null;
    inputEl.disabled = true;

    const elapsedTime = time - Number(secondsEl.textContent);

    if (completed) {
        const speed = elapsedTime > 0
            ? (inputEl.value.length / elapsedTime).toFixed(2)
            : 0;

        statisticsEl.innerHTML = `
            <p>Elapsed time: ${elapsedTime}s</p>
            <p>Your speed: ${speed} characters per second</p>
        `;
    } else {
        statisticsEl.innerHTML = `
            <p>Your time has run out.</p>
        `;
    }
};

const startTimer = () => {
    if (started) return;

    started = true;
    fifteenBtn.disabled = true;
    thirtyBtn.disabled = true;

    timeInterval = setInterval(() => {
        let remainingTime = Number(secondsEl.textContent) - 1;

        secondsEl.textContent = remainingTime;

        if (remainingTime <= 0) {
            secondsEl.textContent = 0;
            endGame(false);
        }
    }, 1000);
};

const inputHandler = () => {
    if (!started) {
        startTimer();
    }

    if (inputEl.value.trim() === textEl.textContent.trim()) {
        endGame(true);
    }
};

inputEl.addEventListener('input', inputHandler);

const restartHandler = () => {
    clearInterval(timeInterval);
    timeInterval = null;
    started = false;

    secondsEl.textContent = time;
    inputEl.value = '';
    inputEl.disabled = false;

    statisticsEl.innerHTML = '';

    fifteenBtn.disabled = false;
    thirtyBtn.disabled = false;

    inputEl.focus();
    textEl.textContent = sensiLorem(8);
};

restartBtn.addEventListener('click', restartHandler);