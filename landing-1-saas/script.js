// ========================================
// Syntho AI - JavaScript v2.0
// Premium Interactions & Animations
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Header scroll effect
    const header = document.querySelector('.header');

    const handleScroll = () => {
        if (window.scrollY > 50) {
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
            const href = this.getAttribute('href');
            if (href === '#') return; // Skip empty anchors

            try {
                const target = document.querySelector(href);
                if (target) {
                    const offset = 100;
                    const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            } catch (err) {
                console.warn('Invalid selector:', href);
            }
        });
    });

    // Scroll-triggered animations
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

    // Observe elements with data-aos attribute
    document.querySelectorAll('[data-aos]').forEach((el, index) => {
        const delay = el.getAttribute('data-aos-delay') || 0;
        el.style.transitionDelay = `${delay}ms`;
        animateOnScroll.observe(el);
    });

    // Observe bento cards for staggered animation
    document.querySelectorAll('.bento-card, .feature-card, .pricing-card, .testimonial-card').forEach((card, index) => {
        card.style.transitionDelay = `${index * 100}ms`;
        card.setAttribute('data-aos', 'fade-up');
        animateOnScroll.observe(card);
    });

    // Parallax effect for gradient orbs
    const orbs = document.querySelectorAll('.orb');

    const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        const moveX = (clientX - centerX) / centerX;
        const moveY = (clientY - centerY) / centerY;

        orbs.forEach((orb, index) => {
            const speed = (index + 1) * 15;
            const x = moveX * speed;
            const y = moveY * speed;
            orb.style.transform = `translate(${x}px, ${y}px)`;
        });
    };

    if (window.innerWidth > 768) {
        window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    // Counter animation for stats
    const animateCounter = (element, target, suffix = '') => {
        const duration = 2000;
        const startTime = performance.now();

        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(target * easeOut);

            element.textContent = current.toLocaleString() + suffix;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        };

        requestAnimationFrame(updateCounter);
    };

    // Observe stats for counter animation
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target.querySelector('.stat-number');
                if (statNumber) {
                    const text = statNumber.textContent.trim();

                    if (text.includes('K')) {
                        animateCounter(statNumber, 50, 'K+');
                    } else if (text.includes('%')) {
                        animateCounter(statNumber, 99.9, '%');
                    } else if (text.includes('/')) {
                        animateCounter(statNumber, 4.9, '/5');
                    }
                }
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-item').forEach(stat => {
        statsObserver.observe(stat);
    });

    // Dashboard animation on scroll
    const dashboardPreview = document.querySelector('.dashboard-preview');
    if (dashboardPreview) {
        const dashboardObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');

                    // Animate bars with delay
                    const bars = entry.target.querySelectorAll('.bar');
                    bars.forEach((bar, index) => {
                        bar.style.animationDelay = `${index * 0.1}s`;
                    });
                }
            });
        }, { threshold: 0.3 });

        dashboardObserver.observe(dashboardPreview);
    }

    // Button hover ripple effect
    document.querySelectorAll('.btn-primary').forEach(btn => {
        btn.addEventListener('mousemove', function (e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            this.style.setProperty('--x', `${x}px`);
            this.style.setProperty('--y', `${y}px`);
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
        const links = document.querySelectorAll('.nav-links a, .nav-actions a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navLinks?.classList.remove('active');
                navActions?.classList.remove('active');
            });
        });
    }

    // Typing effect for code preview
    const codePreview = document.querySelector('.code-preview code');
    if (codePreview && window.innerWidth > 768) {
        const codeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('typing');
                    codeObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        codeObserver.observe(codePreview);
    }

    // Pricing card hover effect
    document.querySelectorAll('.pricing-card').forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-8px)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = '';
        });
    });

    // Testimonial card tilt effect
    document.querySelectorAll('.testimonial-card').forEach(card => {
        card.addEventListener('mousemove', function (e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = '';
        });
    });

    console.log('✨ Syntho AI - Page loaded with premium effects!');
});
