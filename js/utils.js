// Utility Functions

/**
 * Game State Management
 */
const gameState = {
    currentScreen: 'loading',
    screenHistory: [],
    playerData: {
        name: 'Mohammed',
        city: 'Makkah',
        connectionOrigin: 'Sanaa',
        connectionDestination: 'Makkah'
    }
};

/**
 * Debounce function to limit function calls
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Clamp a number between min and max
 */
function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

/**
 * Generate random number between min and max
 */
function random(min, max) {
    return Math.random() * (max - min) + min;
}

/**
 * Check if user prefers reduced motion
 */
function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Format number with leading zeros
 */
function padZero(num, size = 2) {
    return String(num).padStart(size, '0');
}

/**
 * Get element by selector with error handling
 */
function $(selector, parent = document) {
    const element = parent.querySelector(selector);
    if (!element) {
        console.warn(`Element not found: ${selector}`);
    }
    return element;
}

/**
 * Get all elements by selector
 */
function $$(selector, parent = document) {
    return Array.from(parent.querySelectorAll(selector));
}

/**
 * Update player data placeholders in the DOM
 */
function updatePlayerData() {
    const data = gameState.playerData;

    const saveFile = document.querySelector('.save-file span') || document.querySelector('.pixel-save-display span');
    if (saveFile) {
        saveFile.textContent = `SAVE FILE: MOHAMMED — YEAR 29 COMPLETE`;
    }

    const pixelSaveFile = document.querySelector('.pixel-save-display span');
    if (pixelSaveFile) {
        pixelSaveFile.textContent = `SAVE FILE: MOHAMMED — YEAR 29 COMPLETE`;
    }

    $$('[data-stat="name"]').forEach((el) => {
        el.textContent = data.name;
    });

    const avatarHimFrame = document.querySelector('#avatar-him')?.closest('.pixel-avatar-frame');
    const avatarHimName = avatarHimFrame?.querySelector('.pixel-name');
    if (avatarHimName) avatarHimName.textContent = data.name;

    const serverBoxes = $$('.server-box p');
    if (serverBoxes.length >= 1) {
        serverBoxes[0].textContent = data.city;
    }

    $$('[data-connection-origin]').forEach((el) => {
        el.textContent = data.connectionOrigin;
    });
    $$('[data-connection-destination]').forEach((el) => {
        el.textContent = data.connectionDestination;
    });
}

/**
 * Initialize particle system
 */
function initParticles() {
    if (prefersReducedMotion()) return;
    
    const canvas = $('#particles-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = window.innerWidth < 768 ? 20 : 50;
    
    class Particle {
        constructor() {
            this.reset();
        }
        
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
        
        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = '#40E0D0';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }
    
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // Resize handler
    window.addEventListener('resize', debounce(() => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }, 250));
}

export { gameState, debounce, clamp, random, prefersReducedMotion, padZero, $, $$, updatePlayerData, initParticles };
