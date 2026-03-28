// Screen Management

import { $, $$, gameState } from './utils.js';
import { animateProgressBar, animateConnectionLine, shakeElement, fadeIn, fadeOut } from './animations.js';

/**
 * Show a specific screen
 */
function showScreen(screenName) {
    // Hide all screens
    const allScreens = $$('.screen');
    allScreens.forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Show target screen
    const targetScreen = $(`.screen[data-screen="${screenName}"]`);
    if (targetScreen) {
        targetScreen.classList.add('active');
        gameState.currentScreen = screenName;
        gameState.screenHistory.push(screenName);
        
        // Trigger screen-specific animations
        handleScreenEnter(screenName);
    }
}

/**
 * Handle screen-specific animations and setup
 */
function handleScreenEnter(screenName) {
    switch (screenName) {
        case 'loading':
            handleLoadingScreen();
            break;
        case 'character-select':
            // Character cards already have CSS animations
            break;
        case 'servers':
            animateConnectionLine();
            break;
        case 'final':
            handleFinalScreen();
            break;
        default:
            break;
    }
}

/**
 * Handle loading screen animation
 */
function handleLoadingScreen() {
    const loadingScreen = $('.loading-screen');
    const progressBar = loadingScreen?.querySelector('.pixel-progress-bar') || loadingScreen?.querySelector('.progress-bar');
    
    if (progressBar) {
        animateProgressBar(progressBar, 2500, () => {
            // Fade out loading screen
            setTimeout(() => {
                fadeOut(loadingScreen, 500, () => {
                    try {
                        sessionStorage.setItem('birthdayMainIntroShown', '1');
                    } catch (_) {}
                    showScreen('main-menu');
                });
            }, 500);
        });
    }
}

/**
 * Handle final screen (loading + message)
 */
function handleFinalScreen() {
    const finalLoading = $('#final-loading');
    const finalMessage = $('#final-message');
    const finalProgress = $('#final-progress');
    const finalProgressText = $('#final-progress-text');
    
    if (!finalLoading || !finalMessage) return;
    
    // Show loading first
    finalLoading.style.display = 'block';
    finalMessage.style.display = 'none';
    
    // Animate progress bar
    let startTime = null;
    const duration = 4000;
    
    function animate(currentTime) {
        if (!startTime) startTime = currentTime;
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const width = progress * 100;
        if (finalProgress) {
            finalProgress.style.width = `${width}%`;
        }
        if (finalProgressText) {
            finalProgressText.textContent = `${Math.round(width)}%`;
        }
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            // Fade out loading, fade in message
            fadeOut(finalLoading, 500, () => {
                fadeIn(finalMessage, 500);
            });
        }
    }
    
    requestAnimationFrame(animate);
}

/**
 * Handle exit button click
 */
function handleExitClick() {
    const exitBtn = $('.exit-btn');
    const exitDenial = $('#exit-denial');
    
    if (!exitBtn || !exitDenial) return;
    
    shakeElement(exitBtn);
    
    // Show denial message
    exitDenial.classList.add('show');
    fadeIn(exitDenial, 300);
    
    // Hide after 3 seconds
    setTimeout(() => {
        fadeOut(exitDenial, 300, () => {
            exitDenial.classList.remove('show');
        });
    }, 3000);
}

/**
 * Setup navigation event listeners
 */
function setupNavigation() {
    // Menu buttons
    const menuButtons = $$('button[data-screen]');
    menuButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const targetScreen = button.dataset.screen;
            if (targetScreen) {
                showScreen(targetScreen);
            }
        });
        
        // Keyboard support
        button.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                button.click();
            }
        });
    });
    
    // Exit button
    const exitBtn = $('.exit-btn');
    if (exitBtn) {
        exitBtn.addEventListener('click', handleExitClick);
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const currentScreen = gameState.currentScreen;
            if (currentScreen !== 'main-menu' && currentScreen !== 'loading') {
                showScreen('main-menu');
            }
        }
    });
}

export { showScreen, setupNavigation, handleScreenEnter };
