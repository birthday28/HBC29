// Countdown Timer Functionality

import { $, padZero } from './utils.js';

/**
 * Initialize countdown timer
 * Set target date in gameState or use a default
 */
function initCountdown(targetDate) {
    const daysEl = $('#days');
    const hoursEl = $('#hours');
    const minutesEl = $('#minutes');
    const secondsEl = $('#seconds');
    
    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;
    
    // Default to 30 days from now if no date provided
    const target = targetDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = target.getTime() - now;
        
        if (distance < 0) {
            // Countdown finished
            daysEl.textContent = '00';
            hoursEl.textContent = '00';
            minutesEl.textContent = '00';
            secondsEl.textContent = '00';
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        daysEl.textContent = padZero(days, 2);
        hoursEl.textContent = padZero(hours, 2);
        minutesEl.textContent = padZero(minutes, 2);
        secondsEl.textContent = padZero(seconds, 2);
    }
    
    // Update immediately
    updateCountdown();
    
    // Update every second
    const interval = setInterval(updateCountdown, 1000);
    
    // Return cleanup function
    return () => clearInterval(interval);
}

/**
 * Setup countdown screen
 */
function setupCountdown() {
    // You can customize the target date here
    // Example: new Date('2026-03-15T00:00:00')
    const targetDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days from now
    return initCountdown(targetDate);
}

export { initCountdown, setupCountdown };
