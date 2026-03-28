// Additional Interactive Features

/**
 * Mission tab switching
 */
function setupMissionTabs() {
    const missionsScreen = document.querySelector('.missions-screen');
    if (!missionsScreen) return;

    const tabs = missionsScreen.querySelectorAll('.pixel-tab');
    const missionCards = missionsScreen.querySelectorAll('.mission-card');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            tabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');
            
            const tabType = tab.dataset.tab;
            
            // Show/hide mission cards based on tab
            missionCards.forEach(card => {
                if (tabType === 'active' && card.classList.contains('active')) {
                    card.style.display = 'block';
                } else if (tabType === 'future' && card.classList.contains('locked')) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
    
    // Show active missions by default
    if (tabs.length > 0) {
        tabs[0].click();
    }
}

/**
 * Initialize all interactive features
 */
function initFeatures() {
    setupMissionTabs();
}

export { setupMissionTabs, initFeatures };
