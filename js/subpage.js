// Entry for multi-page routes (folders like /quest/, /play/, etc.)

import { updatePlayerData, initParticles } from './utils.js';

const SCROLL_KEY_PREFIX = 'birthdayScroll:';

function scrollStorageKey() {
    return SCROLL_KEY_PREFIX + window.location.pathname;
}

window.addEventListener('pagehide', () => {
    try {
        sessionStorage.setItem(scrollStorageKey(), String(window.scrollY));
    } catch (_) {}
});

function restoreScrollPosition() {
    try {
        const v = sessionStorage.getItem(scrollStorageKey());
        if (v == null || v === '') return;
        const y = parseInt(v, 10);
        if (Number.isNaN(y)) return;
        requestAnimationFrame(() => {
            requestAnimationFrame(() => window.scrollTo(0, y));
        });
    } catch (_) {}
}
import { handleScreenEnter } from './screens.js';
import { initFeatures } from './features.js';

function initSubpage() {
    updatePlayerData();

    const page = document.body.dataset.page;

    if (window.innerWidth >= 768) {
        initParticles();
    }

    initFeatures();

    if (page) {
        setTimeout(() => handleScreenEnter(page), 80);
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            window.location.href = '../index.html';
        }
    });

    window.addEventListener('resize', () => {
        const canvas = document.getElementById('particles-canvas');
        if (canvas && window.innerWidth >= 768) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
    });

    restoreScrollPosition();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSubpage);
} else {
    initSubpage();
}
