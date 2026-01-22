// ========================================
// AURUM - JavaScript v2.0
// Elegant Restaurant Interactions
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Header scroll effect
    const header = document.querySelector('.header');

    const handleScroll = () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 100;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const animateOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                animateOnScroll.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        .feature-card,
        .menu-item,
        .exp-card,
        .info-item {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .feature-card.visible,
        .menu-item.visible,
        .exp-card.visible,
        .info-item.visible {
            opacity: 1;
            transform: translateY(0);
        }
        
        .story-content,
        .story-visual {
            opacity: 0;
            transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .story-content {
            transform: translateX(-40px);
        }
        
        .story-visual {
            transform: translateX(40px);
        }
        
        .story-content.visible,
        .story-visual.visible {
            opacity: 1;
            transform: translateX(0);
        }
        
        .hero-title span {
            opacity: 0;
            transform: translateY(40px);
            animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        
        .hero-title span:nth-child(1) { animation-delay: 0.2s; }
        .hero-title span:nth-child(2) { animation-delay: 0.4s; }
        
        @keyframes fadeUp {
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .hero-text, .hero-cta {
            opacity: 0;
            animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        
        .hero-text { animation-delay: 0.6s; }
        .hero-cta { animation-delay: 0.8s; }
        
        @keyframes fadeIn {
            to { opacity: 1; }
        }
    `;
    document.head.appendChild(style);

    // Observe elements
    document.querySelectorAll('.feature-card, .menu-item, .exp-card').forEach((el, index) => {
        el.style.transitionDelay = `${index * 100}ms`;
        animateOnScroll.observe(el);
    });

    document.querySelectorAll('.info-item').forEach((el, index) => {
        el.style.transitionDelay = `${index * 100}ms`;
        animateOnScroll.observe(el);
    });

    document.querySelectorAll('.story-content, .story-visual').forEach(el => {
        animateOnScroll.observe(el);
    });

    // Parallax effect for hero
    const heroOverlay = document.querySelector('.hero-overlay');

    if (heroOverlay && window.innerWidth > 768) {
        window.addEventListener('scroll', () => {
            const scroll = window.scrollY;
            if (scroll < window.innerHeight) {
                heroOverlay.style.transform = `translateY(${scroll * 0.3}px)`;
            }
        }, { passive: true });
    }

    // Form submission
    const reservationsForm = document.querySelector('.reservations-form');
    if (reservationsForm) {
        reservationsForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const button = this.querySelector('button[type="submit"]');
            const originalContent = button.innerHTML;

            button.innerHTML = '<span>Request Received</span>';
            button.style.background = '#4CAF50';

            this.reset();

            setTimeout(() => {
                button.innerHTML = originalContent;
                button.style.background = '';
            }, 3000);
        });
    }

    // Set minimum date for reservation
    const dateInput = document.querySelector('input[type="date"]');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    // Menu item hover effect
    document.querySelectorAll('.menu-item').forEach(item => {
        item.addEventListener('mouseenter', function () {
            this.querySelector('.item-name').style.color = 'var(--accent)';
        });

        item.addEventListener('mouseleave', function () {
            this.querySelector('.item-name').style.color = '';
        });
    });

    // Experience card hover
    document.querySelectorAll('.exp-card').forEach(card => {
        card.addEventListener('mouseenter', function () {
            const icon = this.querySelector('.exp-placeholder svg');
            if (icon) {
                icon.style.transform = 'scale(1.1)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });

        card.addEventListener('mouseleave', function () {
            const icon = this.querySelector('.exp-placeholder svg');
            if (icon) {
                icon.style.transform = '';
            }
        });
    });

    // Mobile menu toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navActions = document.querySelector('.nav-actions');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navLinks?.classList.toggle('active');
            navActions?.classList.toggle('active');
        });

        // Close menu when clicking a link
        const links = document.querySelectorAll('.nav-links a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navLinks?.classList.remove('active');
                navActions?.classList.remove('active');
            });
        });
    }

    console.log('✦ AURUM - Page loaded with elegance!');
});
