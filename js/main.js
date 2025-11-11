// ================================
// Smooth Scroll Navigation
// ================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            const navMenu = document.querySelector('.nav-menu');
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                document.querySelector('.mobile-menu-toggle').classList.remove('active');
            }
        }
    });
});

// ================================
// Header Scroll Effect
// ================================
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Highlight current section in navigation
    highlightNavigation();

    lastScroll = currentScroll;
});

// ================================
// Mobile Menu Toggle
// ================================
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// ================================
// Highlight Active Navigation Item
// ================================
function highlightNavigation() {
    const sections = document.querySelectorAll('.section, #hero');
    const navLinks = document.querySelectorAll('.nav-menu a');

    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const scrollPosition = window.pageYOffset + 150;

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// ================================
// Intersection Observer for Fade-in Animations
// ================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            // Trigger counter animation for stat cards
            if (entry.target.classList.contains('stat-card')) {
                const numbers = entry.target.querySelectorAll('.stat-number');
                numbers.forEach(number => {
                    if (!number.classList.contains('counted')) {
                        animateCounter(number);
                        number.classList.add('counted');
                    }
                });
            }
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in, .stat-card, .benefit-card, .collab-card').forEach(el => {
    observer.observe(el);
});

// ================================
// Counter Animation
// ================================
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const frameDuration = 1000 / 60; // 60 FPS
    const totalFrames = Math.round(duration / frameDuration);
    let frame = 0;

    const counter = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;
        const currentCount = Math.round(target * easeOutQuad(progress));
        element.textContent = currentCount;

        if (frame === totalFrames) {
            clearInterval(counter);
            element.textContent = target;
        }
    }, frameDuration);
}

// Easing function for smooth animation
function easeOutQuad(t) {
    return t * (2 - t);
}

// ================================
// Scroll Indicator Animation
// ================================
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
        const aboutSection = document.getElementById('about');
        if (aboutSection) {
            aboutSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// ================================
// Initialize on Page Load
// ================================
window.addEventListener('load', () => {
    // Add loaded class to body for CSS animations
    document.body.classList.add('loaded');

    // Initial highlight of navigation
    highlightNavigation();
});

// ================================
// Hero Background Parallax Effect (Optional)
// ================================
const heroBackground = document.querySelector('.hero-background');
if (heroBackground) {
    window.addEventListener('scroll', () => {
        const scrollPosition = window.pageYOffset;
        if (scrollPosition < window.innerHeight) {
            heroBackground.style.transform = `translateY(${scrollPosition * 0.5}px)`;
        }
    });
}

// ================================
// Prevent scroll when mobile menu is open
// ================================
const preventScroll = (e) => {
    if (navMenu.classList.contains('active')) {
        e.preventDefault();
    }
};

// Add touch event listeners for mobile
document.addEventListener('touchmove', preventScroll, { passive: false });

// ================================
// Console Welcome Message
// ================================
console.log('%c모이소 작가 협업 제안 페이지', 'color: #FFB800; font-size: 20px; font-weight: bold;');
console.log('%c제주 대표 핸드메이드 소품샵', 'color: #4A90E2; font-size: 14px;');
console.log('%cwww.jejumoiso.com', 'color: #666; font-size: 12px;');
