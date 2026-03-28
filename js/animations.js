// Animation Functions

import { $, random, prefersReducedMotion } from './utils.js';

/**
 * Animate progress bar from 0 to 100%
 */
function animateProgressBar(element, duration, callback) {
    if (!element) return;
    
    const progressFill = element.querySelector('.progress-fill') || element.querySelector('.pixel-progress-fill');
    // Look for progress text in the same container or parent
    const progressText = element.querySelector('.progress-text') || 
                        element.parentElement?.querySelector('.progress-text') ||
                        element.closest('.loading-content')?.querySelector('.progress-text') ||
                        element.closest('.final-loading')?.querySelector('.progress-text');
    
    if (!progressFill) return;
    
    let startTime = null;
    const targetWidth = 100;
    
    function animate(currentTime) {
        if (!startTime) startTime = currentTime;
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const width = progress * targetWidth;
        progressFill.style.width = `${width}%`;
        
        if (progressText) {
            progressText.textContent = `${Math.round(width)}%`;
        }
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            if (callback) callback();
        }
    }
    
    requestAnimationFrame(animate);
}

/**
 * Trigger heart burst effect
 */
function triggerHeartBurst(x, y, container) {
    if (prefersReducedMotion()) return;
    
    const heartEmojis = ['🎂', '✨', '🌟', '⭐', '🕯️', '💭', '🌙', '☀️'];
    const particleCount = 15;
    
    for (let i = 0; i < particleCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart-particle';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = `${x}px`;
        heart.style.top = `${y}px`;
        
        const angle = (Math.PI * 2 * i) / particleCount;
        const distance = random(100, 200);
        const burstX = Math.cos(angle) * distance;
        const burstY = Math.sin(angle) * distance;
        const rotation = random(-360, 360);
        
        heart.style.setProperty('--burst-x', `${burstX}px`);
        heart.style.setProperty('--burst-y', `${burstY}px`);
        heart.style.setProperty('--burst-rotate', `${rotation}deg`);
        
        container.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 1500);
    }
}

/**
 * Animate connection line drawing
 */
function animateConnectionLine() {
    const line = $('#connection-path');
    if (!line) return;
    
    // Check if mobile (vertical layout)
    const isMobile = window.innerWidth < 768;
    const svg = line.closest('svg');
    
    if (isMobile && svg) {
        // Update SVG for horizontal layout on mobile
        svg.setAttribute('viewBox', '0 0 200 100');
        line.setAttribute('x1', '0');
        line.setAttribute('y1', '50');
        line.setAttribute('x2', '200');
        line.setAttribute('y2', '50');
    }
    
    const length = line.getTotalLength();
    line.style.strokeDasharray = length;
    line.style.strokeDashoffset = length;
    
    // Trigger animation
    setTimeout(() => {
        line.style.transition = 'stroke-dashoffset 2s ease-out';
        line.style.strokeDashoffset = 0;
    }, 100);
}

/**
 * Typewriter effect (optional enhancement)
 */
function typewriterEffect(element, text, speed = 50) {
    if (!element) return;
    
    element.textContent = '';
    let index = 0;
    
    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

/**
 * Shake animation for exit button
 */
function shakeElement(element) {
    if (!element) return;
    
    element.classList.add('shake');
    setTimeout(() => {
        element.classList.remove('shake');
    }, 500);
}

/**
 * Fade in element
 */
function fadeIn(element, duration = 300) {
    if (!element) return;
    
    element.style.opacity = '0';
    element.style.display = 'block';
    
    let startTime = null;
    
    function animate(currentTime) {
        if (!startTime) startTime = currentTime;
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        element.style.opacity = progress;
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    }
    
    requestAnimationFrame(animate);
}

/**
 * Fade out element
 */
function fadeOut(element, duration = 300, callback) {
    if (!element) return;
    
    let startTime = null;
    const startOpacity = parseFloat(getComputedStyle(element).opacity) || 1;
    
    function animate(currentTime) {
        if (!startTime) startTime = currentTime;
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        element.style.opacity = startOpacity * (1 - progress);
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            element.style.display = 'none';
            if (callback) callback();
        }
    }
    
    requestAnimationFrame(animate);
}

export {
    animateProgressBar,
    triggerHeartBurst,
    animateConnectionLine,
    typewriterEffect,
    shakeElement,
    fadeIn,
    fadeOut
};
