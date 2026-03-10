/* ========================================
   ANIMATIONS JAVASCRIPT
   Enhanced animation controls and effects
   ======================================== */

// ========== SCROLL REVEAL ANIMATION ==========
class ScrollReveal {
    constructor() {
        this.elements = document.querySelectorAll('[data-aos]');
        this.observer = null;
        this.init();
    }

    init() {
        if ('IntersectionObserver' in window) {
            this.setupIntersectionObserver();
        } else {
            // Fallback for older browsers
            this.revealAll();
        }
    }

    setupIntersectionObserver() {
        const options = {
            threshold: 0.15,
            rootMargin: '0px 0px -100px 0px'
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.revealElement(entry.target);
                }
            });
        }, options);

        this.elements.forEach(el => this.observer.observe(el));
    }

    revealElement(element) {
        const animation = element.dataset.aos || 'fade-up';
        const delay = element.dataset.aosDelay || 0;
        
        setTimeout(() => {
            element.classList.add('aos-animate');
            element.style.animation = `${animation} 0.8s ease-out forwards`;
        }, delay);
    }

    revealAll() {
        this.elements.forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
    }
}

// ========== PARALLAX EFFECT ==========
class ParallaxEffect {
    constructor(selector) {
        this.elements = document.querySelectorAll(selector);
        this.init();
    }

    init() {
        if (this.elements.length === 0) return;
        
        window.addEventListener('scroll', () => {
            this.update();
        });
    }

    update() {
        const scrolled = window.pageYOffset;
        
        this.elements.forEach(el => {
            const speed = el.dataset.parallaxSpeed || 0.5;
            const offset = scrolled * speed;
            el.style.transform = `translateY(${offset}px)`;
        });
    }
}

// ========== TYPED TEXT EFFECT ==========
class TypedText {
    constructor(element, words, options = {}) {
        this.element = element;
        this.words = words;
        this.wordIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        this.options = {
            typeSpeed: options.typeSpeed || 100,
            deleteSpeed: options.deleteSpeed || 50,
            pauseTime: options.pauseTime || 2000,
            loop: options.loop !== false
        };
        this.init();
    }

    init() {
        if (!this.element) return;
        this.type();
    }

    type() {
        const currentWord = this.words[this.wordIndex];
        
        if (this.isDeleting) {
            this.charIndex--;
        } else {
            this.charIndex++;
        }

        this.element.textContent = currentWord.substring(0, this.charIndex);

        let speed = this.isDeleting ? this.options.deleteSpeed : this.options.typeSpeed;

        if (!this.isDeleting && this.charIndex === currentWord.length) {
            speed = this.options.pauseTime;
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.wordIndex++;
            
            if (this.wordIndex === this.words.length) {
                if (this.options.loop) {
                    this.wordIndex = 0;
                } else {
                    return;
                }
            }
            
            speed = 500;
        }

        setTimeout(() => this.type(), speed);
    }
}

// ========== COUNT UP ANIMATION ==========
class CountUp {
    constructor(element, target, duration = 2000) {
        this.element = element;
        this.target = parseInt(target);
        this.duration = duration;
        this.start = 0;
        this.increment = this.target / (duration / 16);
        this.current = 0;
    }

    animate() {
        this.current += this.increment;
        
        if (this.current >= this.target) {
            this.element.textContent = this.target;
            return;
        }
        
        this.element.textContent = Math.floor(this.current);
        requestAnimationFrame(() => this.animate());
    }

    start() {
        this.animate();
    }
}

// ========== PROGRESS BAR ANIMATION ==========
class ProgressBar {
    constructor(element, percentage, duration = 1000) {
        this.element = element;
        this.percentage = percentage;
        this.duration = duration;
    }

    animate() {
        this.element.style.width = '0%';
        this.element.style.transition = `width ${this.duration}ms ease-out`;
        
        setTimeout(() => {
            this.element.style.width = `${this.percentage}%`;
        }, 10);
    }
}

// ========== STAGGER ANIMATION ==========
class StaggerAnimation {
    constructor(elements, animation, delay = 100) {
        this.elements = elements;
        this.animation = animation;
        this.delay = delay;
    }

    start() {
        this.elements.forEach((el, index) => {
            setTimeout(() => {
                el.style.animation = this.animation;
            }, index * this.delay);
        });
    }
}

// ========== PARTICLE BACKGROUND ==========
class ParticleBackground {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 50;
        this.init();
    }

    init() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                radius: Math.random() * 2 + 1,
                vx: Math.random() * 2 - 1,
                vy: Math.random() * 2 - 1
            });
        }
        
        this.animate();
        
        window.addEventListener('resize', () => {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        });
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;
            
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = 'rgba(0, 212, 255, 0.5)';
            this.ctx.fill();
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// ========== SMOOTH SCROLL TO ==========
function smoothScrollTo(target, duration = 800) {
    const targetElement = typeof target === 'string' ? document.querySelector(target) : target;
    if (!targetElement) return;
    
    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const run = easeInOutQuad(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
    }

    function easeInOutQuad(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }

    requestAnimationFrame(animation);
}

// ========== PAGE LOADER ==========
class PageLoader {
    constructor() {
        this.loader = document.querySelector('.page-loader');
        this.init();
    }

    init() {
        if (!this.loader) return;
        
        window.addEventListener('load', () => {
            this.hide();
        });
    }

    show() {
        if (this.loader) {
            this.loader.style.opacity = '1';
            this.loader.style.pointerEvents = 'all';
        }
    }

    hide() {
        if (this.loader) {
            this.loader.style.opacity = '0';
            setTimeout(() => {
                this.loader.style.display = 'none';
            }, 500);
        }
    }
}

// ========== INITIALIZE ANIMATIONS ==========
document.addEventListener('DOMContentLoaded', () => {
    // Initialize scroll reveal
    new ScrollReveal();
    
    // Initialize parallax effect
    new ParallaxEffect('[data-parallax]');
    
    // Initialize page loader
    new PageLoader();
    
    // Count up animation for stats
    const statNumbers = document.querySelectorAll('.stat-number');
    const observerOptions = {
        threshold: 0.5
    };
    
    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                const target = entry.target.textContent;
                const numericValue = parseInt(target.replace(/\D/g, ''));
                if (!isNaN(numericValue)) {
                    const counter = new CountUp(entry.target, numericValue);
                    counter.start();
                    entry.target.dataset.animated = 'true';
                }
            }
        });
    }, observerOptions);
    
    statNumbers.forEach(stat => statObserver.observe(stat));
    
    console.log('[Animations] Initialized successfully');
});

// ========== UTILITY FUNCTIONS ==========

// Debounce function for performance
function debounce(func, wait = 100) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit = 100) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Export for use in other files
if (typeof window !== 'undefined') {
    window.AnimationUtils = {
        ScrollReveal,
        ParallaxEffect,
        TypedText,
        CountUp,
        ProgressBar,
        StaggerAnimation,
        ParticleBackground,
        PageLoader,
        smoothScrollTo,
        debounce,
        throttle,
        isInViewport
    };
}
