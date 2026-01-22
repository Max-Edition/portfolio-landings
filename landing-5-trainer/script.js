/*
    BODYCRAFT - FITNESS TRAINER LANDING PAGE
    Interaction Script
    
    Handles:
    - Mobile Menu Toggle
    - Smooth Scroll
    - Header hide/show on scroll (smart navbar)
*/

document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Menu ---
    const mobileBtn = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileBtn.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
        });
    }

    // --- Smooth Anchor Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            // Close mobile menu
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                mobileBtn.textContent = '☰';
            }

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // --- Smart Header (Hide on scroll down, show on scroll up) ---
    let lastScrollY = window.scrollY;
    const header = document.querySelector('header');

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;

        // Hide header if scrolling down more than 100px
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }

        lastScrollY = currentScrollY;
    });

    // --- Stats Counter Animation (Intersection Observer) ---
    // Animates numbers when they scroll into view
    const stats = document.querySelectorAll('.stat h3');
    const observerOptions = { threshold: 0.5 };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const value = target.innerText; // e.g. "2400+"

                // Only animate if it's a number
                if (value.match(/\d/)) {
                    // Simple fade-in and scale up effect for now to keep it minimal
                    // Ideally we would increment numbers here
                    target.style.opacity = 0;
                    target.style.transform = 'translateY(20px)';
                    target.style.transition = 'all 0.6s ease-out';

                    setTimeout(() => {
                        target.style.opacity = 1;
                        target.style.transform = 'translateY(0)';
                    }, 100);

                    observer.unobserve(target);
                }
            }
        });
    }, observerOptions);

    stats.forEach(stat => statsObserver.observe(stat));
});
