let display = document.querySelector('#valueDisplay')
let incrementBtn = document.querySelector('#incrementButton');
let decrementBtn = document.querySelector('#decrementButton');
let resetBtn = document.querySelector('#resetButton');

let currentValue = 0;

function updateDisplay() {
    display.textContent = currentValue;
}


incrementBtn.addEventListener('click', () => {
    currentValue++;
    updateDisplay();
});

decrementBtn.addEventListener('click', () => {
    currentValue--;
    updateDisplay();
});

resetBtn.addEventListener('click', () => {
    currentValue = 0;
    updateDisplay();
});