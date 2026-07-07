
document.addEventListener('DOMContentLoaded', function() {
    const letters = document.querySelectorAll('.letter');
    const numberEighteen = document.getElementById('numberEighteen');
    
    // Create confetti
    createConfetti();
    
    // Create decorative stars
    createDecorativeStars();
    
    // Create sparkles
    createSparkles();
    
    // Animate letters
    letters.forEach((letter, index) => {
        const rotation = (Math.random() - 0.5) * 15;
        letter.style.setProperty('--rotation', `${rotation}deg`);
        setTimeout(() => {
            letter.classList.add('visible');
        }, 150 + index * 70);
    });
    
    // Animate number
    setTimeout(() => {
        numberEighteen.classList.add('visible');
    }, 150 + letters.length * 70 + 400);
    
    // Random tiny letter movements for playful effect
    setInterval(() => {
        letters.forEach((letter) => {
            if (Math.random() > 0.97) {
                const newRotation = (Math.random() - 0.5) * 8;
                letter.style.setProperty('--rotation', `${newRotation}deg`);
            }
        });
    }, 600);
    
    // Add click effect to Batgirl
    const batgirl = document.querySelector('.batgirl');
    if (batgirl) {
        batgirl.addEventListener('click', function() {
            createBurst();
            this.style.transform = 'scale(1.2) rotate(5deg)';
            setTimeout(() => {
                this.style.transform = '';
            }, 300);
        });
    }
    
    // Add click effect to number 18
    const numberElement = document.querySelector('.number');
    if (numberElement) {
        numberElement.addEventListener('click', function() {
            createBurst();
        });
    }
});

function createConfetti() {
    const colors = ['#e74c3c', '#f39c12', '#2ecc71', '#3498db', '#9b59b6', '#1abc9c', '#e91e63', '#ffeb3b'];
    for (let i = 0; i < 60; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
            confetti.style.animationDelay = (Math.random() * 2) + 's';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            document.body.appendChild(confetti);
            
            // Remove confetti after animation
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }, i * 100);
    }
    
    // Continuous confetti
    setInterval(() => {
        if (Math.random() > 0.6) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }
    }, 300);
}

function createDecorativeStars() {
    const notebookPage = document.querySelector('.notebook-page');
    const stars = ['⭐', '✨', '🌟', '💫'];
    for (let i = 0; i < 12; i++) {
        const star = document.createElement('div');
        star.className = 'decorative-star';
        star.textContent = stars[Math.floor(Math.random() * stars.length)];
        star.style.left = (Math.random() * 80 + 10) + '%';
        star.style.top = (Math.random() * 80 + 10) + '%';
        star.style.animationDelay = (Math.random() * 2) + 's';
        star.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
        star.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
        notebookPage.appendChild(star);
    }
}

function createSparkles() {
    const batgirlContainer = document.querySelector('.batgirl-container');
    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = (Math.random() * 100) + '%';
        sparkle.style.top = (Math.random() * 100) + '%';
        sparkle.style.animationDelay = (Math.random() * 1.5) + 's';
        batgirlContainer.style.position = 'relative';
        batgirlContainer.appendChild(sparkle);
    }
}

function createBurst() {
    const colors = ['#e74c3c', '#f39c12', '#2ecc71', '#3498db', '#9b59b6'];
    for (let i = 0; i < 25; i++) {
        const burst = document.createElement('div');
        burst.style.position = 'fixed';
        burst.style.width = '15px';
        burst.style.height = '15px';
        burst.style.borderRadius = '50%';
        burst.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        burst.style.left = '50%';
        burst.style.top = '50%';
        burst.style.pointerEvents = 'none';
        burst.style.zIndex = '9999';
        document.body.appendChild(burst);
        
        const angle = (i / 25) * Math.PI * 2;
        const velocity = 150 + Math.random() * 100;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        let posX = 0;
        let posY = 0;
        let opacity = 1;
        let scale = 1;
        
        const animate = () => {
            posX += vx * 0.02;
            posY += vy * 0.02 + 2;
            opacity -= 0.02;
            scale -= 0.01;
            
            if (opacity > 0) {
                burst.style.transform = `translate(${posX}px, ${posY}px) scale(${scale})`;
                burst.style.opacity = opacity;
                requestAnimationFrame(animate);
            } else {
                burst.remove();
            }
        };
        requestAnimationFrame(animate);
    }
}
