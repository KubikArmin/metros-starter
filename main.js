const startButton = document.querySelector('#startButton');
const rulesButton = document.querySelector('#rulesButton');
const playerInput = document.querySelector('#playerInput');
const warningMessage = document.querySelector('#warningMessage');
const modal = document.querySelector('#rulesModal');
const closeButton = document.querySelector('#closeButton');

startButton.addEventListener('click', () => {
    const playerName = playerInput.value;
    if (playerName) {
        window.location.href = `game.html?playerName=${playerName}`;
    }
    else {
        warningMessage.classList.toggle("visible", playerInput.value === '');
    }
});

// Nyitás gomb
rulesButton.addEventListener('click', () => {
    modal.classList.add('visible');
});

// Bezárás gomb
closeButton.addEventListener('click', () => {
    modal.classList.remove('visible');
});

playerInput.addEventListener('input', () => {
    warningMessage.classList.toggle("visible", playerInput.value === '');
});