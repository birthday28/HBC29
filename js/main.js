// Main Entry Point

import { updatePlayerData, initParticles, gameState } from './utils.js';
import { setupNavigation, showScreen } from './screens.js';
import { initFeatures } from './features.js';

/**
 * Initialize the game
 */
function initGame() {
    // Update player data placeholders
    updatePlayerData();
    
    // Setup navigation
    setupNavigation();
    
    // Initialize particle background (desktop only)
    if (window.innerWidth >= 768) {
        initParticles();
    }
    
    // Initialize interactive features
    initFeatures();
    
    // First visit this tab: loading animation. After that, return straight to menu (no replay when coming back from subpages).
    try {
        if (sessionStorage.getItem('birthdayMainIntroShown') === '1') {
            showScreen('main-menu');
        } else {
            showScreen('loading');
        }
    } catch (_) {
        showScreen('loading');
    }
    
    // Handle window resize
    window.addEventListener('resize', () => {
        const canvas = document.getElementById('particles-canvas');
        if (canvas && window.innerWidth >= 768) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
    });
    
    console.log('🎂 Birthday Game Initialized');
}

// Wait for DOM to be ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGame);
} else {
    initGame();
}

// Export for potential external use
export { initGame, gameState };
