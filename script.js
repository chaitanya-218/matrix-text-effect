let para = document.querySelector('p');
let text = para.innerText;
let characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

let iteration = 0;
let intervalId = null; // Store the interval ID

function randomText() {
    let str = text.split('').map((char, index) => {
        if (iteration > index) {
            return char;
        }
        return characters[Math.floor(Math.random() * characters.length)];
    }).join('');
    
    para.innerText = str;
    
    if (iteration >= text.length) {
        clearInterval(intervalId); // Stop when animation completes
        intervalId = null;
    }
    
    iteration += 0.2;
}

para.addEventListener('mouseenter', () => {
    // Clear any existing interval before starting a new one
    if (intervalId) {
        clearInterval(intervalId);
    }
    
    iteration = 0;
    intervalId = setInterval(randomText, 30);
});