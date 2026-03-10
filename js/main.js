/* ========================================
   MAIN JAVASCRIPT - CRUISE SHIP MANAGEMENT
   ======================================== */

// ========== GLOBAL STATE ==========
const AppState = {
    user: null,
    cart: [],
    bookings: [],
    isLoggedIn: false
};

// ========== DOM ELEMENTS ==========
const DOM = {
    navbar: document.querySelector('.navbar'),
    navMenu: document.querySelector('.nav-menu'),
    hamburger: document.getElementById('hamburger'),
    loginBtn: document.getElementById('loginBtn'),
    signupBtn: document.getElementById('signupBtn'),
    heroGetStarted: document.getElementById('heroGetStarted'),
    learnMore: document.getElementById('learnMore'),
    loginModal: document.getElementById('loginModal'),
    modalOverlay: document.getElementById('modalOverlay'),
    closeModal: document.getElementById('closeModal'),
    contactForm: document.getElementById('contactForm'),
    ctaSignup: document.getElementById('ctaSignup'),
    ctaDemo: document.getElementById('ctaDemo')
};

// ========== LOGGER UTILITY ==========
const Logger = {
    log: (action, details = {}) => {
        const timestamp = new Date().toISOString();
        const logEntry = {
            timestamp,
            action,
            details,
            userAgent: navigator.userAgent,
            page: window.location.pathname
        };
        
        console.log(`[${timestamp}] ${action}:`, details);
        
        // Store in localStorage (in production, send to Firebase)
        const logs = JSON.parse(localStorage.getItem('app_logs') || '[]');
        logs.push(logEntry);
        
        // Keep only last 100 logs
        if (logs.length > 100) {
            logs.shift();
        }
        
        localStorage.setItem('app_logs', JSON.stringify(logs));
        
        return logEntry;
    },
    
    error: (action, error) => {
        const timestamp = new Date().toISOString();
        const errorEntry = {
            timestamp,
            action,
            error: error.message,
            stack: error.stack,
            page: window.location.pathname
        };
        
        console.error(`[${timestamp}] ERROR in ${action}:`, error);
        
        const errorLogs = JSON.parse(localStorage.getItem('error_logs') || '[]');
        errorLogs.push(errorEntry);
        
        if (errorLogs.length > 50) {
            errorLogs.shift();
        }
        
        localStorage.setItem('error_logs', JSON.stringify(errorLogs));
        
        return errorEntry;
    },
    
    getLogs: () => {
        return JSON.parse(localStorage.getItem('app_logs') || '[]');
    },
    
    getErrors: () => {
        return JSON.parse(localStorage.getItem('error_logs') || '[]');
    },
    
    clearLogs: () => {
        localStorage.removeItem('app_logs');
        localStorage.removeItem('error_logs');
        console.log('Logs cleared');
    }
};

// ========== NAVBAR FUNCTIONALITY ==========
const Navbar = {
    init: () => {
        // Scroll effect
        window.addEventListener('scroll', Navbar.handleScroll);
        
        // Hamburger menu
        if (DOM.hamburger) {
            DOM.hamburger.addEventListener('click', Navbar.toggleMenu);
        }
        
        // Navigation links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', Navbar.handleNavClick);
        });
        
        // Service buttons
        const serviceButtons = document.querySelectorAll('.btn-service');
        serviceButtons.forEach(btn => {
            btn.addEventListener('click', Navbar.handleServiceClick);
        });
        
        Logger.log('NAVBAR_INITIALIZED');
    },
    
    handleScroll: () => {
        if (DOM.navbar) {
            if (window.scrollY > 50) {
                DOM.navbar.classList.add('scrolled');
            } else {
                DOM.navbar.classList.remove('scrolled');
            }
        }
    },
    
    toggleMenu: () => {
        DOM.navMenu?.classList.toggle('active');
        DOM.hamburger?.classList.toggle('active');
        Logger.log('MENU_TOGGLED');
    },
    
    handleNavClick: (e) => {
        const href = e.target.getAttribute('href');
        
        if (href?.startsWith('#')) {
            e.preventDefault();
            const section = document.querySelector(href);
            
            if (section) {
                section.scrollIntoView({ behavior: 'smooth' });
                
                // Update active state
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                e.target.classList.add('active');
                
                // Close mobile menu
                DOM.navMenu?.classList.remove('active');
                DOM.hamburger?.classList.remove('active');
                
                Logger.log('NAVIGATION_CLICKED', { section: href });
            }
        }
    },
    
    handleServiceClick: (e) => {
        const role = e.target.dataset.role;
        Logger.log('SERVICE_BUTTON_CLICKED', { role });
        
        // Redirect to appropriate login page
        const rolePages = {
            voyager: 'pages/voyager/login.html',
            admin: 'pages/admin/login.html',
            manager: 'pages/manager/login.html',
            staff: 'pages/head-cook/login.html'
        };
        
        if (rolePages[role]) {
            window.location.href = rolePages[role];
        }
    }
};

// ========== MODAL FUNCTIONALITY ==========
const Modal = {
    init: () => {
        // Open modal buttons
        [DOM.loginBtn, DOM.signupBtn, DOM.heroGetStarted, DOM.ctaSignup].forEach(btn => {
            btn?.addEventListener('click', Modal.open);
        });
        
        // Close modal
        DOM.closeModal?.addEventListener('click', Modal.close);
        DOM.modalOverlay?.addEventListener('click', Modal.close);
        
        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && DOM.loginModal?.classList.contains('active')) {
                Modal.close();
            }
        });
        
        Logger.log('MODAL_INITIALIZED');
    },
    
    open: () => {
        DOM.loginModal?.classList.add('active');
        document.body.style.overflow = 'hidden';
        Logger.log('MODAL_OPENED');
    },
    
    close: () => {
        DOM.loginModal?.classList.remove('active');
        document.body.style.overflow = '';
        Logger.log('MODAL_CLOSED');
    }
};

// ========== SCROLL ANIMATIONS ==========
const ScrollAnimations = {
    init: () => {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };
        
        const observer = new IntersectionObserver(ScrollAnimations.handleIntersect, observerOptions);
        
        // Observe all feature cards and service cards
        const animatedElements = document.querySelectorAll(
            '.feature-card, .service-card, .about-grid, .contact-grid'
        );
        
        animatedElements.forEach(el => {
            observer.observe(el);
        });
        
        Logger.log('SCROLL_ANIMATIONS_INITIALIZED', { 
            elementsCount: animatedElements.length 
        });
    },
    
    handleIntersect: (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }
};

// ========== SMOOTH SCROLL ==========
const SmoothScroll = {
    init: () => {
        // Learn more button
        DOM.learnMore?.addEventListener('click', () => {
            const featuresSection = document.getElementById('features');
            featuresSection?.scrollIntoView({ behavior: 'smooth' });
            Logger.log('LEARN_MORE_CLICKED');
        });
        
        // Demo button
        DOM.ctaDemo?.addEventListener('click', () => {
            const contactSection = document.getElementById('contact');
            contactSection?.scrollIntoView({ behavior: 'smooth' });
            Logger.log('DEMO_REQUESTED');
        });
    }
};

// ========== CONTACT FORM ==========
const ContactForm = {
    init: () => {
        DOM.contactForm?.addEventListener('submit', ContactForm.handleSubmit);
        Logger.log('CONTACT_FORM_INITIALIZED');
    },
    
    handleSubmit: (e) => {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        
        Logger.log('CONTACT_FORM_SUBMITTED', data);
        
        // Show success notification
        Notifications.show('Thank you! Your message has been sent successfully.', 'success');
        
        // Reset form
        e.target.reset();
        
        // In production, send to Firebase or email service
    }
};

// ========== NOTIFICATIONS ==========
const Notifications = {
    show: (message, type = 'info') => {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        const styles = {
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6',
            color: 'white',
            padding: '16px 24px',
            borderRadius: '8px',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)',
            zIndex: '10000',
            animation: 'slideInFromRight 0.4s ease',
            maxWidth: '350px'
        };
        
        Object.assign(notification.style, styles);
        
        document.body.appendChild(notification);
        
        Logger.log('NOTIFICATION_SHOWN', { message, type });
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'fadeOut 0.4s ease forwards';
            setTimeout(() => notification.remove(), 400);
        }, 3000);
    }
};

// ========== UTILITY FUNCTIONS ==========
const Utils = {
    formatCurrency: (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(amount);
    },
    
    formatDate: (date) => {
        return new Intl.DateTimeFormat('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }).format(new Date(date));
    },
    
    formatTime: (date) => {
        return new Intl.DateTimeFormat('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        }).format(new Date(date));
    },
    
    generateId: () => {
        return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    },
    
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    validateEmail: (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },
    
    validatePhone: (phone) => {
        const re = /^[\d\s\-\+\(\)]+$/;
        return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
    }
};

// ========== LOCAL STORAGE ==========
const Storage = {
    set: (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            Logger.log('STORAGE_SET', { key });
            return true;
        } catch (error) {
            Logger.error('STORAGE_SET_ERROR', error);
            return false;
        }
    },
    
    get: (key, defaultValue = null) => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            Logger.error('STORAGE_GET_ERROR', error);
            return defaultValue;
        }
    },
    
    remove: (key) => {
        try {
            localStorage.removeItem(key);
            Logger.log('STORAGE_REMOVED', { key });
            return true;
        } catch (error) {
            Logger.error('STORAGE_REMOVE_ERROR', error);
            return false;
        }
    },
    
    clear: () => {
        try {
            localStorage.clear();
            Logger.log('STORAGE_CLEARED');
            return true;
        } catch (error) {
            Logger.error('STORAGE_CLEAR_ERROR', error);
            return false;
        }
    }
};

// ========== RIPPLE EFFECT ==========
const RippleEffect = {
    init: () => {
        const buttons = document.querySelectorAll('.btn, .feature-card, .service-card');
        
        buttons.forEach(button => {
            button.addEventListener('click', RippleEffect.create);
        });
    },
    
    create: (e) => {
        const button = e.currentTarget;
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = `${size}px`;
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        ripple.classList.add('ripple-effect');
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        
        button.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    }
};

// ========== PERFORMANCE MONITORING ==========
const Performance = {
    init: () => {
        if ('performance' in window) {
            window.addEventListener('load', Performance.logMetrics);
        }
    },
    
    logMetrics: () => {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            const paintData = performance.getEntriesByType('paint');
            
            const metrics = {
                pageLoadTime: perfData.loadEventEnd - perfData.fetchStart,
                domContentLoaded: perfData.domContentLoadedEventEnd - perfData.fetchStart,
                firstPaint: paintData.find(entry => entry.name === 'first-paint')?.startTime,
                firstContentfulPaint: paintData.find(entry => entry.name === 'first-contentful-paint')?.startTime
            };
            
            Logger.log('PERFORMANCE_METRICS', metrics);
        }, 0);
    }
};

// ========== INITIALIZATION ==========
const App = {
    init: () => {
        try {
            Logger.log('APP_INITIALIZATION_STARTED');
            
            // Initialize all modules
            Navbar.init();
            Modal.init();
            ScrollAnimations.init();
            SmoothScroll.init();
            ContactForm.init();
            RippleEffect.init();
            Performance.init();
            
            Logger.log('APP_INITIALIZATION_COMPLETED');
            
            // Log page view
            Logger.log('PAGE_VIEW', {
                page: window.location.pathname,
                referrer: document.referrer,
                timestamp: new Date().toISOString()
            });
            
        } catch (error) {
            Logger.error('APP_INITIALIZATION_ERROR', error);
            console.error('Failed to initialize app:', error);
        }
    }
};

// ========== START APP ==========
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', App.init);
} else {
    App.init();
}

// ========== EXPORT FOR USE IN OTHER FILES ==========
window.CruiseApp = {
    AppState,
    Logger,
    Utils,
    Storage,
    Notifications
};
