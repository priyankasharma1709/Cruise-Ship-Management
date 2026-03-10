/* ========================================
   VOYAGER DASHBOARD JAVASCRIPT
   ======================================== */

let currentUser = null;
let cart = [];

// Check authentication on page load
function checkAuth() {
    // Check for demo mode user in storage first
    const demoUser = sessionStorage.getItem('cruise_user') || localStorage.getItem('cruise_user');
    
    if (demoUser) {
        // Demo mode - use stored user data
        try {
            currentUser = JSON.parse(demoUser);
            console.log('[Dashboard] Demo mode user:', currentUser);
            initDashboard(currentUser);
            return;
        } catch (e) {
            console.error('[Dashboard] Error parsing demo user:', e);
        }
    }
    
    // Check Firebase auth
    firebase.auth().onAuthStateChanged((user) => {
        if (!user && !currentUser) {
            // No Firebase user and no demo user - redirect to login
            window.location.href = 'login.html';
            return;
        }
        
        if (user) {
            currentUser = user;
            initDashboard(user);
        }
    });
}

// Initialize auth check
checkAuth();

function initDashboard(user) {
    // Update user info in UI
    const displayName = user.displayName || user.email?.split('@')[0] || 'Voyager';
    document.getElementById('userName').textContent = displayName;
    document.getElementById('profileName').textContent = displayName;
    
    // Set avatar initials
    const nameForInitials = user.displayName || user.email || 'DV';
    const initials = nameForInitials
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .substring(0, 2);
    document.getElementById('profileAvatar').textContent = initials;
    
    // Initialize navigation
    initNavigation();
    
    // Initialize quick actions
    initQuickActions();
    
    // Initialize logout
    initLogout();
    
    // Load real data
    loadCateringMenu();
    loadStationeryItems();
    loadMyOrders(user.uid);
    loadMyBookings(user.uid);
    
    // Initialize cart
    initCart();
    
    // Load dashboard statistics
    loadDashboardStats(user.uid);
}

// ========== LOAD DASHBOARD STATS ==========
function loadDashboardStats(userId) {
    const db = firebase.firestore();
    
    // Load total orders count
    db.collection('orders')
        .where('userId', '==', userId)
        .get()
        .then(snapshot => {
            document.getElementById('totalOrders').textContent = snapshot.size;
            
            // Calculate total spent
            let totalSpent = 0;
            snapshot.forEach(doc => {
                const order = doc.data();
                totalSpent += parseFloat(order.total || 0);
            });
            document.getElementById('totalSpent').textContent = `₹${totalSpent.toFixed(0)}`;
        })
        .catch(error => {
            console.error('Error loading orders stats:', error);
        });
    
    // Load total bookings count
    db.collection('bookings')
        .where('userId', '==', userId)
        .get()
        .then(snapshot => {
            document.getElementById('totalBookings').textContent = snapshot.size;
        })
        .catch(error => {
            console.error('Error loading bookings stats:', error);
        });
}

// ========== NAVIGATION ==========
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.content-section');
    const pageTitle = document.getElementById('pageTitle');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            const sectionId = item.dataset.section;
            
            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            // Show selected section
            sections.forEach(section => section.classList.remove('active'));
            const targetSection = document.getElementById(`${sectionId}-section`);
            if (targetSection) {
                targetSection.classList.add('active');
            }
            
            // Update page title
            const sectionTitles = {
                'overview': 'Dashboard Overview',
                'catering': 'Catering Services',
                'stationery': 'Stationery & Gifts',
                'movie': 'Movie Tickets',
                'beauty': 'Beauty Salon',
                'fitness': 'Fitness Center',
                'party': 'Party Hall',
                'orders': 'My Orders',
                'bookings': 'My Bookings'
            };
            pageTitle.textContent = sectionTitles[sectionId] || 'Dashboard';
            
            logActivity('SECTION_VIEWED', { section: sectionId });
        });
    });
    
    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.dashboard-sidebar');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
    }
}

// ========== LOGOUT ==========
function initLogout() {
    const logoutBtn = document.getElementById('logoutBtn');
    
    logoutBtn.addEventListener('click', async () => {
        if (confirm('Are you sure you want to logout?')) {
            try {
                // Clear demo mode storage
                sessionStorage.removeItem('cruise_user');
                sessionStorage.removeItem('cruise_auth_token');
                localStorage.removeItem('cruise_user');
                localStorage.removeItem('cruise_auth_token');
                
                // Sign out from Firebase if available
                if (typeof firebase !== 'undefined' && firebase.auth) {
                    await firebase.auth().signOut();
                }
                
                window.location.href = 'login.html';
            } catch (error) {
                console.error('Logout error:', error);
                // Still redirect even if Firebase logout fails
                window.location.href = 'login.html';
            }
        }
    });
}

// ========== LOAD CATERING MENU ==========
function loadCateringMenu() {
    const db = firebase.firestore();
    const container = document.querySelector('#cateringItems');
    if (!container) return;
    
    container.innerHTML = '<p style="text-align: center;">Loading menu...</p>';
    
    db.collection('catering').get().then(snapshot => {
        container.innerHTML = '';
        
        snapshot.forEach(doc => {
            const item = doc.data();
            const card = document.createElement('div');
            card.className = 'item-card';
            card.innerHTML = `
                <div class="item-image">${item.icon || '🍽️'}</div>
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p>${item.description || ''}</p>
                    <div class="item-price">₹${parseFloat(item.price).toFixed(2)}</div>
                </div>
                <button class="btn btn-primary btn-add-cart" onclick="addToCart('${doc.id}', '${item.name}', ${item.price}, 'catering')">
                    Add to Cart
                </button>
            `;
            container.appendChild(card);
        });
        
        if (snapshot.empty) {
            container.innerHTML = '<p style="text-align: center;">No menu items available at the moment.</p>';
        }
    }).catch(error => {
        console.error('Error loading menu:', error);
        container.innerHTML = '<p style="text-align: center;">Error loading menu items.</p>';
    });
}

// ========== LOAD STATIONERY ITEMS ==========
function loadStationeryItems() {
    const db = firebase.firestore();
    const container = document.querySelector('#stationery-section .items-grid');
    if (!container) return;
    
    container.innerHTML = '<p style="text-align: center;">Loading items...</p>';
    
    db.collection('stationery').get().then(snapshot => {
        container.innerHTML = '';
        
        snapshot.forEach(doc => {
            const item = doc.data();
            const card = document.createElement('div');
            card.className = 'item-card';
            card.innerHTML = `
                <div class="item-image">${item.icon || '📝'}</div>
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p>${item.description || ''}</p>
                    <div class="item-price">₹${parseFloat(item.price).toFixed(2)}</div>
                </div>
                <button class="btn btn-primary btn-add-cart" onclick="addToCart('${doc.id}', '${item.name}', ${item.price}, 'stationery')">
                    Add to Cart
                </button>
            `;
            container.appendChild(card);
        });
        
        if (snapshot.empty) {
            container.innerHTML = '<p style="text-align: center;">No items available at the moment.</p>';
        }
    }).catch(error => {
        console.error('Error loading items:', error);
        container.innerHTML = '<p style="text-align: center;">Error loading items.</p>';
    });
}

// ========== LOAD MY ORDERS ==========
function loadMyOrders(userId) {
    const db = firebase.firestore();
    const container = document.querySelector('#orders-section .orders-list');
    if (!container) return;
    
    container.innerHTML = '<p style="text-align: center;">Loading orders...</p>';
    
    // Try with orderBy first, fallback to simple query if index doesn't exist
    db.collection('orders')
        .where('userId', '==', userId)
        .orderBy('createdAt', 'desc')
        .get()
        .then(snapshot => {
            displayOrders(snapshot, container);
        })
        .catch(error => {
            console.error('Error loading orders:', error);
            
            // If index error, try simple query without orderBy
            if (error.code === 'failed-precondition' || error.message.includes('index')) {
                console.warn('⚠️ Firestore index missing. Loading orders without sorting...');
                console.warn('Create index at: https://console.firebase.google.com/project/cruise-ship-management-47d73/firestore/indexes');
                
                db.collection('orders')
                    .where('userId', '==', userId)
                    .get()
                    .then(snapshot => {
                        displayOrders(snapshot, container);
                    })
                    .catch(err => {
                        console.error('Error loading orders (fallback):', err);
                        container.innerHTML = '<p style="text-align: center; color: #e74c3c;">⚠️ Error loading orders. Please refresh the page.</p>';
                    });
            } else {
                container.innerHTML = '<p style="text-align: center; color: #e74c3c;">⚠️ Error loading orders. Please refresh the page.</p>';
            }
        });
}

function displayOrders(snapshot, container) {
    container.innerHTML = '';
    
    if (snapshot.empty) {
        container.innerHTML = '<p style="text-align: center;">No orders yet. Start shopping!</p>';
        return;
    }
    
    snapshot.forEach(doc => {
        const order = doc.data();
        const card = document.createElement('div');
        card.className = 'order-card';
        
        const orderDate = order.createdAt ? new Date(order.createdAt.toDate()).toLocaleDateString() : 'N/A';
        const itemsList = order.items ? order.items.map(item => `${item.quantity}x ${item.name}`).join(', ') : 'No items';
        
        card.innerHTML = `
            <div class="order-header">
                <div class="order-id">Order #${doc.id.substr(0, 8).toUpperCase()}</div>
                <div class="order-date">${orderDate}</div>
            </div>
            <div class="order-items">
                <p>${itemsList}</p>
            </div>
            <div class="order-footer">
                <div class="order-total">₹${parseFloat(order.total).toFixed(2)}</div>
                <div class="order-status status-${order.status}">${order.status || 'Pending'}</div>
            </div>
        `;
        container.appendChild(card);
    });
}

// ========== LOAD MY BOOKINGS ==========
function loadMyBookings(userId) {
    const db = firebase.firestore();
    const container = document.querySelector('#bookings-section .bookings-list');
    if (!container) return;
    
    container.innerHTML = '<p style="text-align: center;">Loading bookings...</p>';
    
    // Try with orderBy first, fallback to simple query if index doesn't exist
    db.collection('bookings')
        .where('userId', '==', userId)
        .orderBy('createdAt', 'desc')
        .get()
        .then(snapshot => {
            displayBookings(snapshot, container);
        })
        .catch(error => {
            console.error('Error loading bookings:', error);
            
            // If index error, try simple query without orderBy
            if (error.code === 'failed-precondition' || error.message.includes('index')) {
                console.warn('⚠️ Firestore index missing for bookings. Loading without sorting...');
                
                db.collection('bookings')
                    .where('userId', '==', userId)
                    .get()
                    .then(snapshot => {
                        displayBookings(snapshot, container);
                    })
                    .catch(err => {
                        console.error('Error loading bookings (fallback):', err);
                        container.innerHTML = '<p style="text-align: center; color: #e74c3c;">⚠️ Error loading bookings. Please refresh the page.</p>';
                    });
            } else {
                container.innerHTML = '<p style="text-align: center; color: #e74c3c;">⚠️ Error loading bookings. Please refresh the page.</p>';
            }
        });
}

function displayBookings(snapshot, container) {
    container.innerHTML = '';
    
    if (snapshot.empty) {
        container.innerHTML = '<p style="text-align: center;">No bookings yet. Make your first booking!</p>';
        return;
    }
    
    snapshot.forEach(doc => {
        const booking = doc.data();
        const card = document.createElement('div');
        card.className = 'booking-card';
        
        const bookingDate = booking.date ? new Date(booking.date).toLocaleDateString() : 'N/A';
        
        card.innerHTML = `
            <div class="booking-header">
                <div class="booking-type">${booking.type || 'Booking'}</div>
                <div class="booking-status status-${booking.status}">${booking.status || 'Confirmed'}</div>
            </div>
            <div class="booking-details">
                <p><strong>Date:</strong> ${bookingDate}</p>
                <p><strong>Time:</strong> ${booking.time || 'N/A'}</p>
                <p><strong>Details:</strong> ${booking.details || 'No details provided'}</p>
            </div>
        `;
        container.appendChild(card);
    });
}

// ========== QUICK ACTIONS ==========
function initQuickActions() {
    const actionCards = document.querySelectorAll('.action-card');
    const navItems = document.querySelectorAll('.nav-item');
    
    actionCards.forEach(card => {
        card.addEventListener('click', () => {
            const section = card.dataset.section;
            
            // Find and click corresponding nav item
            navItems.forEach(item => {
                if (item.dataset.section === section) {
                    item.click();
                }
            });
        });
    });
}

// ========== CART FUNCTIONALITY ==========
function initCart() {
    updateCartDisplay();
    
    // Connect checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', placeOrder);
    }
}

function addToCart(itemId, itemName, itemPrice, itemType) {
    const existingItem = cart.find(i => i.id === itemId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: itemId,
            name: itemName,
            price: itemPrice,
            type: itemType,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    alert(`${itemName} added to cart!`);
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    const cartItems = document.getElementById('cartItems');
    
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    }
    
    if (cartTotal) {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = '₹' + total.toFixed(2);
    }
    
    if (cartItems) {
        cartItems.innerHTML = '';
        cart.forEach(item => {
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <div>${item.name} x${item.quantity}</div>
                <div>₹${(item.price * item.quantity).toFixed(2)}</div>
            `;
            cartItems.appendChild(div);
        });
    }
}

// ========== CART FUNCTIONALITY ==========

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartItems.innerHTML = `
        <div class="cart-list">
            ${cart.map(item => `
                <div class="cart-item">
                    <span>${item.name} x${item.quantity}</span>
                    <span>₹${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            `).join('')}
        </div>
        <div class="cart-total-display">
            <strong>Total: ₹${total.toFixed(2)}</strong>
        </div>
    `;
}

function placeOrder() {
    if (!currentUser || cart.length === 0) {
        alert('Please add items to cart first.');
        return;
    }
    
    const db = firebase.firestore();
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const orderData = {
        userId: currentUser.uid,
        userEmail: currentUser.email || currentUser.uid,
        items: cart.map(item => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            type: item.type || 'catering'
        })),
        total: total,
        status: 'pending',
        type: cart[0]?.type || 'catering',
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    
    db.collection('orders').add(orderData)
        .then(() => {
            alert('Order placed successfully!');
            cart = [];
            updateCartDisplay();
            loadMyOrders(currentUser.uid);
            loadDashboardStats(currentUser.uid);
        })
        .catch(error => {
            console.error('Error placing order:', error);
            alert('Error placing order. Please try again.');
        });
}

// ========== LOAD USER DATA ==========
async function loadUserData(userId) {
    try {
        // Load orders
        const ordersResult = await window.firebaseService.getCateringOrders(userId);
        if (ordersResult.success) {
            updateOrdersDisplay(ordersResult.orders);
            updateStats(ordersResult.orders);
        }
        
        // Load bookings
        const bookingsResult = await window.firebaseService.getBookings(userId);
        if (bookingsResult.success) {
            updateBookingsDisplay(bookingsResult.bookings);
        }
    } catch (error) {
        console.error('[Dashboard] Load user data error:', error);
    }
}

function updateOrdersDisplay(orders) {
    const ordersList = document.querySelector('.orders-list');
    
    if (!ordersList) return;
    
    if (orders.length === 0) {
        ordersList.innerHTML = '<p>No orders yet</p>';
        return;
    }
    
    ordersList.innerHTML = orders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div class="order-id">Order #${order.id.substring(0, 8)}</div>
                <div class="order-date">${new Date(order.createdAt || order.orderDate).toLocaleDateString()}</div>
            </div>
            <div class="order-items">
                <p>${order.items.map(item => `${item.quantity}x ${item.name}`).join(', ')}</p>
            </div>
            <div class="order-footer">
                <div class="order-total">₹${order.totalAmount.toFixed(2)}</div>
                <div class="order-status status-${order.status}">${order.status}</div>
            </div>
        </div>
    `).join('');
}

function updateBookingsDisplay(bookings) {
    // Implementation for bookings display
    console.log('[Dashboard] Bookings loaded:', bookings.length);
}

function updateStats(orders) {
    const totalOrders = orders.length;
    const totalSpent = orders.reduce((sum, order) => sum + order.totalAmount, 0);
    
    document.getElementById('totalOrders').textContent = totalOrders;
    document.getElementById('totalSpent').textContent = `₹${totalSpent.toFixed(0)}`;
}

// ========== UTILITIES ==========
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
        animation: 'slideInFromRight 0.4s ease'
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
        details
    };
    
    console.log(`[Activity] ${action}:`, details);
    
    // Store in localStorage
    const logs = JSON.parse(localStorage.getItem('activity_logs') || '[]');
    logs.push(logEntry);
    
    if (logs.length > 100) logs.shift();
    
    localStorage.setItem('activity_logs', JSON.stringify(logs));
}

console.log('[Dashboard] Initialized successfully');
