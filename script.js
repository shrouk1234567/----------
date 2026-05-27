// --- Elements Selectors ---
const startBtn = document.getElementById('startBtn');
const userNameInput = document.getElementById('userName');
const inputCard = document.getElementById('inputCard');
const envelopeWrapper = document.getElementById('envelopeWrapper');
const personalizedMessage = document.getElementById('personalizedMessage');
const envelope = document.querySelector('.envelope');
const canvas = document.getElementById('confettiCanvas');
const ctx = canvas.getContext('2d');

let confetti = [];
let animationFrameId;

// --- Step 1: Process User Name Entry ---
startBtn.addEventListener('click', () => {
    const name = userNameInput.value.trim();
    
    // Fallback if user leaves it empty
    const finalName = name !== "" ? name : "🌸"; 
    
    // Set Personalized Message with subtle sparkling emojis
    personalizedMessage.innerHTML = `كل عام وأنت بخير يا ${finalName} ❤️🥳`;
    
    // Transition UI Elements smoothly
    inputCard.classList.add('hidden');
    envelopeWrapper.classList.remove('hidden');
});

// Allow press "Enter" key inside input field to trigger button
userNameInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') startBtn.click();
});

// --- Step 2: Handle Envelope Click Animation ---
envelope.addEventListener('click', function() {
    if (!envelopeWrapper.classList.contains('open')) {
        envelopeWrapper.classList.add('open');
        // Delay confetti burst slightly to match card pop-up
        setTimeout(initConfetti, 500); 
    }
});

// --- Step 3: Confetti Effect Logic ---
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);

class ConfettiParticle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height - canvas.height; // start above viewport
        this.size = Math.random() * 6 + 4;
        // Warm Islamic Festive Palette: Gold, Emerald Green, Soft Crimson, Cream White
        const colors = ['#d4af37', '#f3e5ab', '#0f4c3a', '#e63946', '#ffffff'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * 3 + 2;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 4 - 2;
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.rotation += this.rotationSpeed;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
    }
}

function initConfetti() {
    resizeCanvas();
    confetti = [];
    for (let i = 0; i < 120; i++) {
        confetti.push(new ConfettiParticle());
    }
    animateConfetti();
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let activeParticles = false;
    
    confetti.forEach((particle) => {
        if (particle.y < canvas.height) {
            particle.update();
            particle.draw();
            activeParticles = true;
        }
    });

    if (activeParticles) {
        animationFrameId = requestAnimationFrame(animateConfetti);
    } else {
        cancelAnimationFrame(animationFrameId);
    }
}