const CORRECT_CODE = "0808";

let currentCode = "";
let currentPosition = 1;

function addDigit(digit) {
    if (currentCode.length < 4) {
        currentCode += digit;
        updateDisplay();

        if (currentCode.length === 4) {
            setTimeout(checkCode, 500);
        }
    }
}

function updateDisplay() {
    for (let i = 1; i <= 4; i++) {
        const digitBox = document.getElementById(`digit${i}`);
        if (i <= currentCode.length) {
            digitBox.textContent = currentCode[i - 1];
            digitBox.classList.add('filled');
        } else {
            digitBox.textContent = '-';
            digitBox.classList.remove('filled');
        }
        digitBox.classList.remove('error');
    }
}

function clearCode() {
    currentCode = "";
    currentPosition = 1;
    updateDisplay();
    document.getElementById('errorMessage').style.display = 'none';
}

function checkCode() {
    const errorMessage = document.getElementById('errorMessage');
    const lockIcon = document.getElementById('lockIcon');

    if (currentCode === CORRECT_CODE) {
        // Código correcto
        lockIcon.textContent = '🔓';
        lockIcon.classList.add('unlocked');

        document.getElementById('bgMusic').play();

        setTimeout(() => {
            document.getElementById('loginForm').style.display = 'none';
            document.getElementById('content').style.display = 'block';
            createFloatingHearts();
        }, 1000);

    } else {
        // Código incorrecto
        for (let i = 1; i <= 4; i++) {
            document.getElementById(`digit${i}`).classList.add('error');
        }

        errorMessage.textContent = "Código incorrecto. ¡Inténtalo de nuevo!";
        errorMessage.style.display = "block";

        setTimeout(() => {
            clearCode();
        }, 1500);
    }
}

function createFloatingHearts() {
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-hearts';
        heart.innerHTML = '💖';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }, 800);
}