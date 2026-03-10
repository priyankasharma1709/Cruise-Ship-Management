/* ========================================
   FIREBASE SERVICE - Database Operations
   ======================================== */

class FirebaseService {
    constructor() {
        this.db = null;
        this.auth = null;
        this.initialized = false;
        this.init();
    }

    init() {
        if (typeof firebase !== 'undefined') {
            this.db = firebase.firestore();
            this.auth = firebase.auth();
            this.initialized = true;
            console.log('[Firebase Service] Initialized successfully');
        } else {
            console.warn('[Firebase Service] Firebase not loaded, using demo mode');
        }
    }

    // ========== AUTHENTICATION ==========
    
    async signUp(email, password, userData) {
        if (!this.initialized) {
            return this.demoSignUp(email, password, userData);
        }

        try {
            const userCredential = await this.auth.createUserWithEmailAndPassword(email, password);
            const user = userCredential.user;

            // Update profile
            await user.updateProfile({
                displayName: userData.firstName + ' ' + userData.lastName
            });

            // Store additional user data
            await this.db.collection('users').doc(user.uid).set({
                ...userData,
                uid: user.uid,
                email: email,
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            });

            // Log activity
            await this.logActivity(user.uid, 'USER_REGISTERED', { email, role: userData.role });

            return { success: true, user };
        } catch (error) {
            console.error('[Firebase Service] Sign up error:', error);
            throw error;
        }
    }

    async signIn(email, password) {
        if (!this.initialized) {
            return this.demoSignIn(email, password);
        }

        try {
            const userCredential = await this.auth.signInWithEmailAndPassword(email, password);
            const user = userCredential.user;

            // Update last login
            await this.db.collection('users').doc(user.uid).update({
                lastLogin: firebase.firestore.FieldValue.serverTimestamp()
            });

            // Log activity
            await this.logActivity(user.uid, 'USER_LOGIN', { email });

            return { success: true, user };
        } catch (error) {
            console.error('[Firebase Service] Sign in error:', error);
            throw error;
        }
    }

    async signOut() {
        if (!this.initialized) {
            localStorage.removeItem('cruise_user');
            sessionStorage.removeItem('cruise_user');
            return { success: true };
        }

        try {
            await this.auth.signOut();
            localStorage.removeItem('cruise_user');
            sessionStorage.removeItem('cruise_user');
            return { success: true };
        } catch (error) {
            console.error('[Firebase Service] Sign out error:', error);
            throw error;
        }
    }

    // ========== CATERING ORDERS ==========
    
    async createCateringOrder(orderData) {
        if (!this.initialized) {
            return this.demoCreateOrder('catering', orderData);
        }

        try {
            const docRef = await this.db.collection('catering_orders').add({
                ...orderData,
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                status: 'pending'
            });

            await this.logActivity(orderData.voyagerId, 'CATERING_ORDER_CREATED', {
                orderId: docRef.id,
                itemCount: orderData.items.length,
                total: orderData.totalAmount
            });

            return { success: true, orderId: docRef.id };
        } catch (error) {
            console.error('[Firebase Service] Create catering order error:', error);
            throw error;
        }
    }

    async getCateringOrders(voyagerId) {
        if (!this.initialized) {
            return this.demoGetOrders('catering', voyagerId);
        }

        try {
            const snapshot = await this.db.collection('catering_orders')
                .where('voyagerId', '==', voyagerId)
                .orderBy('createdAt', 'desc')
                .limit(50)
                .get();

            const orders = [];
            snapshot.forEach(doc => {
                orders.push({ id: doc.id, ...doc.data() });
            });

            return { success: true, orders };
        } catch (error) {
            console.error('[Firebase Service] Get catering orders error:', error);
            throw error;
        }
    }

    // ========== STATIONERY ORDERS ==========
    
    async createStationeryOrder(orderData) {
        if (!this.initialized) {
            return this.demoCreateOrder('stationery', orderData);
        }

        try {
            const docRef = await this.db.collection('stationery_orders').add({
                ...orderData,
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                status: 'pending'
            });

            await this.logActivity(orderData.voyagerId, 'STATIONERY_ORDER_CREATED', {
                orderId: docRef.id,
                itemCount: orderData.items.length,
                total: orderData.totalAmount
            });

            return { success: true, orderId: docRef.id };
        } catch (error) {
            console.error('[Firebase Service] Create stationery order error:', error);
            throw error;
        }
    }

    // ========== BOOKINGS ==========
    
    async createBooking(bookingData) {
        if (!this.initialized) {
            return this.demoCreateBooking(bookingData);
        }

        try {
            const docRef = await this.db.collection('bookings').add({
                ...bookingData,
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                status: 'confirmed'
            });

            await this.logActivity(bookingData.voyagerId, 'BOOKING_CREATED', {
                bookingId: docRef.id,
                type: bookingData.type,
                date: bookingData.date
            });

            return { success: true, bookingId: docRef.id };
        } catch (error) {
            console.error('[Firebase Service] Create booking error:', error);
            throw error;
        }
    }

    async getBookings(voyagerId) {
        if (!this.initialized) {
            return this.demoGetBookings(voyagerId);
        }

        try {
            const snapshot = await this.db.collection('bookings')
                .where('voyagerId', '==', voyagerId)
                .orderBy('createdAt', 'desc')
                .limit(50)
                .get();

            const bookings = [];
            snapshot.forEach(doc => {
                bookings.push({ id: doc.id, ...doc.data() });
            });

            return { success: true, bookings };
        } catch (error) {
            console.error('[Firebase Service] Get bookings error:', error);
            throw error;
        }
    }

    // ========== INVENTORY ==========
    
    async getInventory(category) {
        if (!this.initialized) {
            return this.demoGetInventory(category);
        }

        try {
            let query = this.db.collection('inventory');
            
            if (category) {
                query = query.where('category', '==', category);
            }

            const snapshot = await query.where('inStock', '==', true).get();

            const items = [];
            snapshot.forEach(doc => {
                items.push({ id: doc.id, ...doc.data() });
            });

            return { success: true, items };
        } catch (error) {
            console.error('[Firebase Service] Get inventory error:', error);
            throw error;
        }
    }

    async addInventoryItem(itemData) {
        if (!this.initialized) {
            return this.demoAddInventoryItem(itemData);
        }

        try {
            const docRef = await this.db.collection('inventory').add({
                ...itemData,
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            });

            return { success: true, itemId: docRef.id };
        } catch (error) {
            console.error('[Firebase Service] Add inventory item error:', error);
            throw error;
        }
    }

    async updateInventoryItem(itemId, updates) {
        if (!this.initialized) {
            return { success: true, itemId };
        }

        try {
            await this.db.collection('inventory').doc(itemId).update({
                ...updates,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            });

            return { success: true, itemId };
        } catch (error) {
            console.error('[Firebase Service] Update inventory item error:', error);
            throw error;
        }
    }

    async deleteInventoryItem(itemId) {
        if (!this.initialized) {
            return { success: true, itemId };
        }

        try {
            await this.db.collection('inventory').doc(itemId).delete();
            return { success: true, itemId };
        } catch (error) {
            console.error('[Firebase Service] Delete inventory item error:', error);
            throw error;
        }
    }

    // ========== ACTIVITY LOGS ==========
    
    async logActivity(userId, action, details = {}) {
        if (!this.initialized) {
            console.log(`[Demo Log] ${action}:`, details);
            return { success: true };
        }

        try {
            await this.db.collection('activity_logs').add({
                userId,
                action,
                details,
                timestamp: firebase.firestore.FieldValue.serverTimestamp(),
                userAgent: navigator.userAgent,
                ipAddress: 'N/A' // In production, get from server
            });

            return { success: true };
        } catch (error) {
            console.error('[Firebase Service] Log activity error:', error);
            // Don't throw error for logging failures
            return { success: false };
        }
    }

    // ========== DEMO MODE FUNCTIONS ==========
    
    demoSignIn(email, password) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (email === 'demo@voyager.com' && password === 'demo123') {
                    resolve({
                        success: true,
                        user: {
                            uid: 'demo-' + Date.now(),
                            email: email,
                            displayName: 'Demo User'
                        }
                    });
                } else {
                    reject(new Error('Invalid demo credentials'));
                }
            }, 500);
        });
    }

    demoSignUp(email, password, userData) {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    success: true,
                    user: {
                        uid: 'demo-' + Date.now(),
                        email: email,
                        displayName: userData.firstName + ' ' + userData.lastName
                    }
                });
            }, 500);
        });
    }

    demoCreateOrder(type, orderData) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const orderId = 'order-' + Date.now();
                console.log(`[Demo] Created ${type} order:`, orderId, orderData);
                resolve({ success: true, orderId });
            }, 300);
        });
    }

    demoGetOrders(type, voyagerId) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const orders = [
                    {
                        id: 'order-1',
                        items: [{ name: 'Burger', quantity: 2, price: 15 }],
                        totalAmount: 30,
                        status: 'delivered',
                        createdAt: new Date(Date.now() - 86400000)
                    },
                    {
                        id: 'order-2',
                        items: [{ name: 'Pizza', quantity: 1, price: 25 }],
                        totalAmount: 25,
                        status: 'pending',
                        createdAt: new Date()
                    }
                ];
                resolve({ success: true, orders });
            }, 300);
        });
    }

    demoCreateBooking(bookingData) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const bookingId = 'booking-' + Date.now();
                console.log('[Demo] Created booking:', bookingId, bookingData);
                resolve({ success: true, bookingId });
            }, 300);
        });
    }

    demoGetBookings(voyagerId) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const bookings = [
                    {
                        id: 'booking-1',
                        type: 'movie',
                        date: new Date(Date.now() + 86400000),
                        timeSlot: '19:00',
                        details: { movieName: 'Ocean Adventure', seats: ['A1', 'A2'] },
                        status: 'confirmed'
                    }
                ];
                resolve({ success: true, bookings });
            }, 300);
        });
    }

    demoGetInventory(category) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const items = [
                    {
                        id: 'item-1',
                        name: 'Cheeseburger',
                        category: 'catering',
                        price: 15,
                        description: 'Delicious beef burger with cheese',
                        inStock: true,
                        imageUrl: ''
                    },
                    {
                        id: 'item-2',
                        name: 'Chocolate Box',
                        category: 'stationery',
                        price: 20,
                        description: 'Premium chocolate gift box',
                        inStock: true,
                        imageUrl: ''
                    }
                ];
                
                const filtered = category ? items.filter(item => item.category === category) : items;
                resolve({ success: true, items: filtered });
            }, 300);
        });
    }

    demoAddInventoryItem(itemData) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const itemId = 'item-' + Date.now();
                console.log('[Demo] Added inventory item:', itemId, itemData);
                resolve({ success: true, itemId });
            }, 300);
        });
    }
}

// Create global instance
const firebaseService = new FirebaseService();

// Export for use in other files
if (typeof window !== 'undefined') {
    window.firebaseService = firebaseService;
}
