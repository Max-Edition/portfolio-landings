/*
    ALEX KOVALENKO - PHOTOGRAPHER PORTFOLIO
    Interaction Script
    
    Handles:
    - Custom Cursor Logic (Optional enhancement possibility)
    - Parallax Background Effect
    - Mobile Navigation Overlay
    - Smooth Scroll
*/

document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Menu Overlay Logic ---
    const mobileBtn = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileBtn.classList.toggle('active'); // To keep button fixed on top

            // Toggle icon state
            if (navLinks.classList.contains('active')) {
                mobileBtn.innerHTML = '✕';
                document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
            } else {
                mobileBtn.innerHTML = 'Menu';
                document.body.style.overflow = '';
            }
        });
    }

    // --- Link Click Handler (Closes Menu) ---
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                mobileBtn.classList.remove('active');
                mobileBtn.innerHTML = 'Menu';
                document.body.style.overflow = '';
            }
        });
    });

    // --- Parallax Effect for Hero Section ---
    const heroBg = document.querySelector('.hero-bg');

    window.addEventListener('scroll', () => {
        const scrollPosition = window.pageYOffset;

        // Only animate if hero is in view (approx)
        if (scrollPosition < 1000 && heroBg) {
            // Move background at 40% speed of scroll
            heroBg.style.transform = `translateY(${scrollPosition * 0.4}px)`;
        }
    });

    // --- Fade In Elements on Scroll ---
    const observerOptions = {
        threshold: 0.2,
        rootMargin: "0px"
    };

    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Select elements to animate (Service cards, Portfolio items)
    const fadeElements = document.querySelectorAll('.service-card, .portfolio-item');

    fadeElements.forEach((el, index) => {
        // Set initial state
        el.style.opacity = 0;
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        // Add staggering delay based on index (simplified)
        el.style.transitionDelay = `${(index % 3) * 0.1}s`;

        fadeObserver.observe(el);
    });

});
