/* ========================================
   ADMIN AUTHENTICATION
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    initializeAdminAuth();
});

function initializeAdminAuth() {
    const loginForm = document.getElementById('adminLoginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const togglePasswordBtn = document.getElementById('togglePassword');

    // Toggle password visibility
    if (togglePasswordBtn) {
        togglePasswordBtn.addEventListener('click', () => {
            const type = passwordInput.type === 'password' ? 'text' : 'password';
            passwordInput.type = type;
            togglePasswordBtn.querySelector('.eye-icon').textContent = type === 'password' ? '👁️' : '🙈';
        });
    }

    // Form submission
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const email = emailInput.value.trim();
            const password = passwordInput.value;

            try {
                // Demo mode check
                if (email === 'admin@cruise.com' && password === 'admin123') {
                    const userData = {
                        uid: 'demo-admin-001',
                        email: email,
                        displayName: 'Demo Admin',
                        role: 'admin',
                        photoURL: null,
                        emailVerified: true
                    };

                    localStorage.setItem('cruise_user', JSON.stringify(userData));
                    localStorage.setItem('cruise_auth_token', 'admin-token-' + Date.now());

                    showNotification('Admin login successful! Redirecting...', 'success');
                    
                    logActivity('ADMIN_LOGIN', { email });

                    setTimeout(() => {
                        // Redirect to admin dashboard (to be created)
                        alert('Admin Dashboard coming soon! You are now logged in as admin.');
                        window.location.href = '../../index.html';
                    }, 1500);
                } else {
                    throw new Error('Invalid admin credentials');
                }

            } catch (error) {
                console.error('[Admin Auth] Login error:', error);
                showNotification('Login failed: ' + error.message, 'error');
            }
        });
    }

    // Auto-fill demo credentials on click
    const demoCredentials = document.querySelector('.demo-credentials');
    if (demoCredentials) {
        demoCredentials.style.cursor = 'pointer';
        demoCredentials.addEventListener('click', () => {
            emailInput.value = 'admin@cruise.com';
            passwordInput.value = 'admin123';
        });
    }
}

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

function logActivity(action, details = {}) {
    const timestamp = new Date().toISOString();
    const logEntry = {
        timestamp,
        action,
        details,
        userType: 'admin'
    };
    
    console.log(`[ADMIN_AUTH] ${action}:`, details);
    
    const logs = JSON.parse(localStorage.getItem('admin_logs') || '[]');
    logs.push(logEntry);
    localStorage.setItem('admin_logs', JSON.stringify(logs));
}

// Check if already logged in as admin
function checkAuthState() {
    const user = JSON.parse(localStorage.getItem('cruise_user') || 'null');
    
    if (user && user.role === 'admin') {
        console.log('[Admin Auth] Already logged in, redirecting...');
        window.location.href = '../../index.html';
    }
}

checkAuthState();
