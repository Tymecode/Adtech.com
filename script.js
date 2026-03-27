/**
 * AdTech Smart Mobility
 * Interaction & Animation Logic
 */

document.addEventListener('DOMContentLoaded', () => {

    // ── 0. THEME TOGGLE ─────────────────────────────────────
    const html = document.documentElement;
    const themeToggleBtn = document.getElementById('themeToggle');
    const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('.theme-icon') : null;

    const DARK = 'dark';
    const LIGHT = 'light';

    function applyTheme(theme) {
        html.setAttribute('data-theme', theme);
        localStorage.setItem('adtech-theme', theme);
        if (themeIcon) {
            themeIcon.textContent = theme === DARK ? '🌙' : '☀️';
        }
    }

    // Load saved preference or default to dark
    const savedTheme = localStorage.getItem('adtech-theme') || DARK;
    applyTheme(savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const current = html.getAttribute('data-theme');
            applyTheme(current === DARK ? LIGHT : DARK);
        });
    }

    // ── 1. SCROLL REVEAL ────────────────────────────────────
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => revealOnScroll.observe(el));

    // ── 2. GLASSMORPHIC NAV SCROLL EFFECT ───────────────────
    const navbar = document.querySelector('.glass-nav');

    window.addEventListener('scroll', () => {
        const isDark = html.getAttribute('data-theme') === DARK;
        if (window.scrollY > 50) {
            navbar.style.background = isDark
                ? 'rgba(5, 5, 7, 0.6)'
                : 'rgba(238, 238, 246, 0.7)';
            navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.background = '';
            navbar.style.boxShadow = 'none';
        }
    });

    // ── 3. SMOOTH SCROLLING ──────────────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const offsetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerOffset;
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
            }
        });
    });

    // ── 4. MOBILE MENU TOGGLE ───────────────────────────────
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinksContainer = document.querySelector('.nav-links');
    const navAnchors = document.querySelectorAll('.nav-links a');

    if (menuToggle && navLinksContainer) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinksContainer.classList.toggle('active');

            // Prevent scrolling when menu is open
            if (navLinksContainer.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close menu when clicking a link
        navAnchors.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinksContainer.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ── 5. HERO INITIAL REVEAL ──────────────────────────────
    setTimeout(() => {
        const hero = document.querySelector('.hero.reveal');
        if (hero) hero.classList.add('active');
    }, 100);
});
