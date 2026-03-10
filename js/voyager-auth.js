/* ========================================
   VOYAGER AUTHENTICATION
   ======================================== */

let authCheckInProgress = false;

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
    initializeVoyagerAuth();
});

function initializeVoyagerAuth() {
    const loginForm = document.getElementById('loginForm');
    const loginBtn = document.getElementById('loginBtn');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const togglePasswordBtn = document.getElementById('togglePassword');
    const googleSignInBtn = document.getElementById('googleSignIn');
    const rememberCheckbox = document.getElementById('remember');

    // Logger
    const log = (action, details = {}) => {
        console.log(`[VOYAGER_AUTH] ${action}:`, details);
        const logEntry = {
            timestamp: new Date().toISOString(),
            action,
            details,
            userType: 'voyager'
        };
        const logs = JSON.parse(localStorage.getItem('voyager_logs') || '[]');
        logs.push(logEntry);
        localStorage.setItem('voyager_logs', JSON.stringify(logs));
    };

    // Toggle password visibility
    if (togglePasswordBtn) {
        togglePasswordBtn.addEventListener('click', () => {
            const type = passwordInput.type === 'password' ? 'text' : 'password';
            passwordInput.type = type;
            togglePasswordBtn.querySelector('.eye-icon').textContent = type === 'password' ? '👁️' : '🙈';
            log('PASSWORD_VISIBILITY_TOGGLED');
        });
    }

    // Form submission
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const email = emailInput.value.trim();
            const password = passwordInput.value;
            const remember = rememberCheckbox?.checked || false;

            // Validate
            if (!validateEmail(email)) {
                showError('emailError', 'Please enter a valid email address');
                return;
            }

            if (password.length < 6) {
                showError('passwordError', 'Password must be at least 6 characters');
                return;
            }

            // Clear errors
            clearErrors();

            // Show loading
            setLoading(true);
            authCheckInProgress = true;

            try {
                log('LOGIN_ATTEMPT', { email, remember });

                // Check if Firebase is available
                if (typeof firebase === 'undefined' || !firebase.auth) {
                    // Demo mode - simulate login
                    await simulateLogin(email, password, remember);
                } else {
                    // Real Firebase authentication
                    await firebaseLogin(email, password, remember);
                }

            } catch (error) {
                log('LOGIN_ERROR', { error: error.message });
                showNotification('Login failed: ' + error.message, 'error');
                setLoading(false);
            }
        });
    }

    // Google Sign In
    if (googleSignInBtn) {
        googleSignInBtn.addEventListener('click', async () => {
            try {
                log('GOOGLE_SIGNIN_ATTEMPT');
                
                // Check if Firebase is available and properly initialized
                if (typeof firebase === 'undefined' || !firebase.auth) {
                    showNotification('Demo Mode: Google Sign-In requires Firebase setup', 'info');
                    log('GOOGLE_SIGNIN_ERROR', { error: 'Firebase not initialized' });
                    return;
                }

                // Check if Firebase app is actually initialized
                if (!firebase.apps || firebase.apps.length === 0) {
                    showNotification('Demo Mode: Please use email/password login', 'info');
                    log('GOOGLE_SIGNIN_ERROR', { error: 'Firebase app not initialized' });
                    return;
                }

                const provider = new firebase.auth.GoogleAuthProvider();
                provider.setCustomParameters({
                    prompt: 'select_account'
                });
                
                const result = await firebase.auth().signInWithPopup(provider);
                
                log('GOOGLE_SIGNIN_SUCCESS', { 
                    email: result.user.email 
                });

                // Store user data
                await storeUserData(result.user, 'voyager');
                
                showNotification('Login successful! Redirecting...', 'success');
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);

            } catch (error) {
                log('GOOGLE_SIGNIN_ERROR', { 
                    error: error.message,
                    code: error.code,
                    details: error
                });
                
                console.error('❌ Google Sign-In Error:', error);
                console.error('Error Code:', error.code);
                console.error('Error Message:', error.message);
                
                // Handle specific Firebase errors
                if (error.code === 'auth/popup-closed-by-user') {
                    showNotification('Google Sign-In cancelled', 'info');
                } else if (error.code === 'auth/popup-blocked') {
                    showNotification('Please allow popups for this site', 'warning');
                } else if (error.code === 'auth/unauthorized-domain') {
                    showNotification('Domain not authorized. Enable in Firebase Console → Authentication → Settings', 'warning');
                } else if (error.code === 'auth/operation-not-allowed') {
                    showNotification('Google Sign-In not enabled. Enable in Firebase Console → Authentication', 'warning');
                } else {
                    showNotification('Google Sign-In unavailable: ' + error.message, 'warning');
                }
            }
        });
    }

    // Auto-fill demo credentials
    const useDemoCredentials = () => {
        emailInput.value = 'demo@voyager.com';
        passwordInput.value = 'demo123';
    };

    // Check for demo credential click
    const demoCredentials = document.querySelector('.demo-credentials');
    if (demoCredentials) {
        demoCredentials.style.cursor = 'pointer';
        demoCredentials.addEventListener('click', useDemoCredentials);
    }
}

// Simulate login for demo purposes
async function simulateLogin(email, password, remember) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Demo credentials check
            if (email === 'demo@voyager.com' && password === 'demo123') {
                const userData = {
                    uid: 'demo-voyager-001',
                    email: email,
                    displayName: 'Demo Voyager',
                    role: 'voyager',
                    photoURL: null,
                    emailVerified: true
                };

                // Store in sessionStorage or localStorage
                const storage = remember ? localStorage : sessionStorage;
                storage.setItem('cruise_user', JSON.stringify(userData));
                storage.setItem('cruise_auth_token', 'demo-token-' + Date.now());

                console.log('[VOYAGER_AUTH] Demo login successful:', userData);

                showNotification('Login successful! Redirecting...', 'success');
                
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);

                resolve(userData);
            } else {
                reject(new Error('Invalid credentials. Use demo@voyager.com / demo123'));
            }
        }, 1000);
    });
}

// Firebase login
async function firebaseLogin(email, password, remember) {
    const userCredential = await firebase.auth().signInWithEmailAndPassword(email, password);
    const user = userCredential.user;

    console.log('[VOYAGER_AUTH] Firebase login successful:', user.email);

    // Set persistence
    const persistence = remember 
        ? firebase.auth.Auth.Persistence.LOCAL 
        : firebase.auth.Auth.Persistence.SESSION;
    
    await firebase.auth().setPersistence(persistence);

    // Store additional data in Firestore
    await storeUserData(user, 'voyager');

    showNotification('Login successful! Redirecting...', 'success');
    
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 1500);

    return user;
}

// Store user data
async function storeUserData(user, role) {
    const userData = {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName || user.email.split('@')[0],
        role: role,
        photoURL: user.photoURL,
        lastLogin: new Date().toISOString(),
        emailVerified: user.emailVerified
    };

    // Store in localStorage
    localStorage.setItem('cruise_user', JSON.stringify(userData));

    // If Firebase is available, store in Firestore
    if (typeof firebase !== 'undefined' && firebase.firestore) {
        try {
            await firebase.firestore().collection('users').doc(user.uid).set({
                ...userData,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            }, { merge: true });

            // Log activity
            await firebase.firestore().collection('activity_logs').add({
                userId: user.uid,
                action: 'USER_LOGIN',
                role: role,
                timestamp: firebase.firestore.FieldValue.serverTimestamp(),
                userAgent: navigator.userAgent
            });
        } catch (error) {
            console.error('[VOYAGER_AUTH] Error storing user data:', error);
        }
    }

    return userData;
}

// Validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Error handling
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('active');
    }
}

function clearErrors() {
    const errors = document.querySelectorAll('.form-error');
    errors.forEach(error => {
        error.textContent = '';
        error.classList.remove('active');
    });
}

// Loading state
function setLoading(isLoading) {
    const loginBtn = document.getElementById('loginBtn');
    const btnText = document.getElementById('btnText');
    const btnLoader = document.getElementById('btnLoader');

    if (isLoading) {
        loginBtn.disabled = true;
        loginBtn.classList.add('loading');
        if (btnText) btnText.style.display = 'none';
        if (btnLoader) btnLoader.style.display = 'inline-flex';
    } else {
        loginBtn.disabled = false;
        loginBtn.classList.remove('loading');
        if (btnText) btnText.style.display = 'inline';
        if (btnLoader) btnLoader.style.display = 'none';
    }
}

// Notifications
function showNotification(message, type = 'info') {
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

    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.4s ease forwards';
        setTimeout(() => notification.remove(), 400);
    }, 3000);
}

// Check if already logged in
function checkAuthState() {
    const user = JSON.parse(localStorage.getItem('cruise_user') || sessionStorage.getItem('cruise_user') || 'null');
    
    if (user && user.role === 'voyager') {
        console.log('[VOYAGER_AUTH] User already logged in, redirecting...');
        window.location.href = 'dashboard.html';
    }
}

// Run auth check on page load
checkAuthState();
