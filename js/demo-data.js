/* ========================================
   DEMO DATA SERVICE
   Centralized demo data for all cruise ship services
   ======================================== */

// Demo data generator with timestamps
const DemoDataService = {
    // Current timestamp
    now: new Date(),
    
    // User IDs for different roles
    users: {
        admin: 'demo_admin_001',
        voyager: 'demo_voyager_001',
        manager: 'demo_manager_001',
        headCook: 'demo_cook_001'
    },
    
    // ========== CATERING MENU ==========
    getCateringMenu: function() {
        return [
            {
                id: 'CAT001',
                name: 'Classic Burger',
                category: 'Main Course',
                price: 250,
                description: 'Juicy beef patty with fresh vegetables',
                icon: '🍔',
                available: true,
                rating: 4.5,
                preparationTime: '15-20 mins'
            },
            {
                id: 'CAT002',
                name: 'Margherita Pizza',
                category: 'Main Course',
                price: 350,
                description: 'Fresh mozzarella, tomatoes, and basil',
                icon: '🍕',
                available: true,
                rating: 4.7,
                preparationTime: '20-25 mins'
            },
            {
                id: 'CAT003',
                name: 'Caesar Salad',
                category: 'Appetizer',
                price: 180,
                description: 'Crisp romaine lettuce with Caesar dressing',
                icon: '🥗',
                available: true,
                rating: 4.3,
                preparationTime: '10 mins'
            },
            {
                id: 'CAT004',
                name: 'Grilled Salmon',
                category: 'Main Course',
                price: 550,
                description: 'Atlantic salmon with herbs and lemon',
                icon: '🐟',
                available: true,
                rating: 4.8,
                preparationTime: '25-30 mins'
            },
            {
                id: 'CAT005',
                name: 'Chocolate Lava Cake',
                category: 'Dessert',
                price: 200,
                description: 'Warm chocolate cake with molten center',
                icon: '🍰',
                available: true,
                rating: 4.9,
                preparationTime: '15 mins'
            },
            {
                id: 'CAT006',
                name: 'Fresh Orange Juice',
                category: 'Beverage',
                price: 80,
                description: 'Freshly squeezed orange juice',
                icon: '🍊',
                available: true,
                rating: 4.6,
                preparationTime: '5 mins'
            },
            {
                id: 'CAT007',
                name: 'Pasta Carbonara',
                category: 'Main Course',
                price: 320,
                description: 'Creamy pasta with bacon and parmesan',
                icon: '🍝',
                available: true,
                rating: 4.6,
                preparationTime: '20 mins'
            },
            {
                id: 'CAT008',
                name: 'Cappuccino',
                category: 'Beverage',
                price: 120,
                description: 'Espresso with steamed milk foam',
                icon: '☕',
                available: true,
                rating: 4.4,
                preparationTime: '5 mins'
            }
        ];
    },
    
    // ========== STATIONERY & GIFTS ==========
    getStationeryItems: function() {
        return [
            {
                id: 'STAT001',
                name: 'Cruise Ship Mug',
                category: 'Souvenirs',
                price: 250,
                description: 'Ceramic mug with ship logo',
                icon: '☕',
                stock: 45,
                available: true
            },
            {
                id: 'STAT002',
                name: 'Travel Journal',
                category: 'Stationery',
                price: 350,
                description: 'Premium leather-bound journal',
                icon: '📓',
                stock: 30,
                available: true
            },
            {
                id: 'STAT003',
                name: 'Ship Logo T-Shirt',
                category: 'Apparel',
                price: 450,
                description: 'Cotton t-shirt with cruise logo',
                icon: '👕',
                stock: 60,
                available: true
            },
            {
                id: 'STAT004',
                name: 'Postcard Set',
                category: 'Souvenirs',
                price: 150,
                description: 'Set of 10 cruise postcards',
                icon: '📮',
                stock: 100,
                available: true
            },
            {
                id: 'STAT005',
                name: 'Ship Cap',
                category: 'Apparel',
                price: 300,
                description: 'Embroidered captain-style cap',
                icon: '🧢',
                stock: 40,
                available: true
            },
            {
                id: 'STAT006',
                name: 'Photo Album',
                category: 'Stationery',
                price: 500,
                description: 'Cruise memories photo album',
                icon: '📸',
                stock: 25,
                available: true
            }
        ];
    },
    
    // ========== MOVIE SCHEDULES ==========
    getMovieSchedules: function() {
        const today = new Date();
        return [
            {
                id: 'MOV001',
                title: 'Ocean Adventure 3D',
                genre: 'Adventure',
                duration: '120 mins',
                rating: 'PG',
                icon: '🌊',
                showTimes: [
                    { time: '14:00', seats: 45, available: 30, price: 200 },
                    { time: '17:00', seats: 45, available: 18, price: 200 },
                    { time: '20:00', seats: 45, available: 35, price: 250 }
                ],
                date: this.formatDate(today),
                poster: '🎬',
                description: 'Spectacular underwater adventure'
            },
            {
                id: 'MOV002',
                title: 'The Great Voyage',
                genre: 'Drama',
                duration: '140 mins',
                rating: 'PG-13',
                icon: '⛵',
                showTimes: [
                    { time: '15:00', seats: 45, available: 25, price: 200 },
                    { time: '19:00', seats: 45, available: 12, price: 250 }
                ],
                date: this.formatDate(today),
                poster: '🎭',
                description: 'Epic tale of seafaring explorers'
            },
            {
                id: 'MOV003',
                title: 'Comedy at Sea',
                genre: 'Comedy',
                duration: '95 mins',
                rating: 'PG',
                icon: '😂',
                showTimes: [
                    { time: '18:00', seats: 45, available: 40, price: 200 },
                    { time: '21:00', seats: 45, available: 38, price: 200 }
                ],
                date: this.formatDate(today),
                poster: '🎪',
                description: 'Hilarious comedy on cruise ship'
            }
        ];
    },
    
    // ========== BEAUTY SALON SERVICES ==========
    getBeautyServices: function() {
        return [
            {
                id: 'BEAUTY001',
                name: 'Hair Cut & Styling',
                category: 'Hair',
                price: 800,
                duration: '45 mins',
                icon: '💇',
                available: true,
                description: 'Professional haircut and styling',
                slots: this.generateTimeSlots(9, 20, 45)
            },
            {
                id: 'BEAUTY002',
                name: 'Manicure & Pedicure',
                category: 'Nails',
                price: 600,
                duration: '60 mins',
                icon: '💅',
                available: true,
                description: 'Complete nail care service',
                slots: this.generateTimeSlots(9, 20, 60)
            },
            {
                id: 'BEAUTY003',
                name: 'Facial Treatment',
                category: 'Facial',
                price: 1200,
                duration: '60 mins',
                icon: '✨',
                available: true,
                description: 'Relaxing facial with premium products',
                slots: this.generateTimeSlots(9, 20, 60)
            },
            {
                id: 'BEAUTY004',
                name: 'Spa Massage',
                category: 'Spa',
                price: 1500,
                duration: '90 mins',
                icon: '💆',
                available: true,
                description: 'Full body relaxation massage',
                slots: this.generateTimeSlots(9, 20, 90)
            },
            {
                id: 'BEAUTY005',
                name: 'Makeup Session',
                category: 'Makeup',
                price: 1000,
                duration: '60 mins',
                icon: '💄',
                available: true,
                description: 'Professional makeup application',
                slots: this.generateTimeSlots(9, 20, 60)
            }
        ];
    },
    
    // ========== FITNESS CENTER SERVICES ==========
    getFitnessServices: function() {
        return [
            {
                id: 'FIT001',
                name: 'Gym Access (Day Pass)',
                category: 'Gym',
                price: 300,
                duration: 'Full Day',
                icon: '🏋️',
                available: true,
                description: 'Access to all gym equipment',
                slots: this.generateTimeSlots(6, 22, 60)
            },
            {
                id: 'FIT002',
                name: 'Personal Training Session',
                category: 'Training',
                price: 800,
                duration: '60 mins',
                icon: '💪',
                available: true,
                description: 'One-on-one with certified trainer',
                slots: this.generateTimeSlots(7, 20, 60)
            },
            {
                id: 'FIT003',
                name: 'Yoga Class',
                category: 'Class',
                price: 400,
                duration: '60 mins',
                icon: '🧘',
                available: true,
                description: 'Group yoga session',
                fixedSlots: ['07:00', '17:00', '19:00']
            },
            {
                id: 'FIT004',
                name: 'Zumba Class',
                category: 'Class',
                price: 350,
                duration: '45 mins',
                icon: '💃',
                available: true,
                description: 'High-energy dance fitness',
                fixedSlots: ['08:00', '18:00']
            },
            {
                id: 'FIT005',
                name: 'Swimming Pool Access',
                category: 'Pool',
                price: 200,
                duration: 'Full Day',
                icon: '🏊',
                available: true,
                description: 'Olympic-size swimming pool',
                slots: this.generateTimeSlots(6, 22, 60)
            }
        ];
    },
    
    // ========== PARTY HALL BOOKINGS ==========
    getPartyHalls: function() {
        return [
            {
                id: 'HALL001',
                name: 'Grand Ballroom',
                capacity: 200,
                pricePerHour: 5000,
                icon: '🏰',
                available: true,
                description: 'Luxurious hall with chandelier',
                amenities: ['DJ System', 'Stage', 'Catering', 'Decorations'],
                slots: this.generateTimeSlots(10, 23, 120)
            },
            {
                id: 'HALL002',
                name: 'Ocean View Hall',
                capacity: 100,
                pricePerHour: 3000,
                icon: '🌊',
                available: true,
                description: 'Panoramic ocean views',
                amenities: ['Sound System', 'Bar Counter', 'Dance Floor'],
                slots: this.generateTimeSlots(10, 23, 120)
            },
            {
                id: 'HALL003',
                name: 'Sunset Terrace',
                capacity: 50,
                pricePerHour: 2000,
                icon: '🌅',
                available: true,
                description: 'Open-air terrace venue',
                amenities: ['Outdoor Seating', 'BBQ Area', 'Bar'],
                slots: this.generateTimeSlots(17, 23, 120)
            },
            {
                id: 'HALL004',
                name: 'VIP Lounge',
                capacity: 30,
                pricePerHour: 1500,
                icon: '👑',
                available: true,
                description: 'Intimate luxury lounge',
                amenities: ['Premium Bar', 'Private Chef', 'Entertainment System'],
                slots: this.generateTimeSlots(10, 23, 120)
            }
        ];
    },
    
    // ========== FOOD ORDERS FOR COOK ==========
    getFoodOrders: function() {
        const orders = [];
        const statuses = ['pending', 'preparing', 'ready', 'delivered'];
        const times = [
            new Date(Date.now() - 10 * 60000),  // 10 mins ago
            new Date(Date.now() - 25 * 60000),  // 25 mins ago
            new Date(Date.now() - 45 * 60000),  // 45 mins ago
            new Date(Date.now() - 60 * 60000),  // 1 hour ago
            new Date(Date.now() - 90 * 60000),  // 1.5 hours ago
        ];
        
        const sampleOrders = [
            {
                items: [
                    { name: 'Classic Burger', quantity: 2, price: 250 },
                    { name: 'Fresh Orange Juice', quantity: 2, price: 80 }
                ],
                cabin: 'A-204',
                customerName: 'John Smith',
                status: 'pending'
            },
            {
                items: [
                    { name: 'Margherita Pizza', quantity: 1, price: 350 },
                    { name: 'Caesar Salad', quantity: 1, price: 180 },
                    { name: 'Cappuccino', quantity: 2, price: 120 }
                ],
                cabin: 'B-156',
                customerName: 'Sarah Johnson',
                status: 'preparing'
            },
            {
                items: [
                    { name: 'Grilled Salmon', quantity: 1, price: 550 },
                    { name: 'Pasta Carbonara', quantity: 1, price: 320 }
                ],
                cabin: 'A-312',
                customerName: 'Mike Davis',
                status: 'ready'
            },
            {
                items: [
                    { name: 'Chocolate Lava Cake', quantity: 3, price: 200 },
                    { name: 'Cappuccino', quantity: 3, price: 120 }
                ],
                cabin: 'C-089',
                customerName: 'Emily Wilson',
                status: 'delivered'
            },
            {
                items: [
                    { name: 'Classic Burger', quantity: 3, price: 250 },
                    { name: 'Pasta Carbonara', quantity: 2, price: 320 },
                    { name: 'Fresh Orange Juice', quantity: 5, price: 80 }
                ],
                cabin: 'B-234',
                customerName: 'David Brown',
                status: 'pending'
            }
        ];
        
        sampleOrders.forEach((order, index) => {
            const total = order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            orders.push({
                id: `ORD${String(index + 1).padStart(4, '0')}`,
                ...order,
                total: total,
                orderTime: times[index],
                specialInstructions: index % 2 === 0 ? 'Extra spicy' : '',
                priority: ['pending', 'preparing'].includes(order.status) ?  'high' : 'normal'
            });
        });
        
        return orders;
    },
    
    // ========== BOOKINGS FOR MANAGER APPROVAL ==========
    getBookingsForApproval: function() {
        const bookings = [];
        const services = ['Movie', 'Beauty Salon', 'Fitness Center', 'Party Hall'];
        const statuses = ['pending', 'approved', 'rejected'];
        const times = [
            new Date(Date.now() - 15 * 60000),  // 15 mins ago
            new Date(Date.now() - 30 * 60000),  // 30 mins ago
            new Date(Date.now() - 60 * 60000),  // 1 hour ago
            new Date(Date.now() - 2 * 3600000), // 2 hours ago
            new Date(Date.now() - 3 * 3600000), // 3 hours ago
        ];
        
        const sampleBookings = [
            {
                service: 'Movie',
                item: 'Ocean Adventure 3D - 20:00',
                customer: 'Alex Turner',
                cabin: 'A-105',
                amount: 500,
                status: 'pending',
                seats: 2
            },
            {
                service: 'Party Hall',
                item: 'Grand Ballroom - 19:00-23:00',
                customer: 'Jennifer Lee',
                cabin: 'VIP-001',
                amount: 20000,
                status: 'pending',
                guests: 150
            },
            {
                service: 'Beauty Salon',
                item: 'Spa Massage - 15:00',
                customer: 'Maria Garcia',
                cabin: 'B-202',
                amount: 1500,
                status: 'approved'
            },
            {
                service: 'Fitness Center',
                item: 'Personal Training - 07:00',
                customer: 'Robert Chen',
                cabin: 'A-308',
                amount: 800,
                status: 'approved'
            },
            {
                service: 'Movie',
                item: 'Comedy at Sea - 21:00',
                customer: 'Lisa Anderson',
                cabin: 'C-112',
                amount: 200,
                status: 'rejected',
                reason: 'Fully booked'
            }
        ];
        
        sampleBookings.forEach((booking, index) => {
            bookings.push({
                id: `BKG${String(index + 1).padStart(4, '0')}`,
                ...booking,
                bookingTime: times[index],
                serviceDate: this.formatDate(new Date(Date.now() + (index + 1) * 86400000))
            });
        });
        
        return bookings;
    },
    
    // ========== USER'S ORDERS ==========
    getUserOrders: function(userId) {
        return [
            {
                id: 'ORD0001',
                userId: userId,
                items: [
                    { name: 'Margherita Pizza',  quantity: 1, price: 350 },
                    { name: 'Cappuccino', quantity: 2, price: 120 }
                ],
                total: 590,
                status: 'delivered',
                orderDate: new Date(Date.now() - 86400000), // Yesterday
                deliveryTime: '45 mins'
            },
            {
                id: 'ORD0002',
                userId: userId,
                items: [
                    { name: 'Grilled Salmon', quantity: 1, price: 550 },
                    { name: 'Caesar Salad', quantity: 1, price: 180 }
                ],
                total: 730,
                status: 'preparing',
                orderDate: new Date(),
                estimatedTime: '25 mins'
            },
            {
                id: 'ORD0003',
                userId: userId,
                items: [
                    { name: 'Ship Logo T-Shirt', quantity: 1, price: 450 },
                    { name: 'Cruise Ship Mug', quantity: 2, price: 250 }
                ],
                total: 950,
                status: 'delivered',
                orderDate: new Date(Date.now() - 172800000), // 2 days ago
                deliveryTime: 'Same day'
            }
        ];
    },
    
    // ========== USER'S BOOKINGS ==========
    getUserBookings: function(userId) {
        return [
            {
                id: 'BKG0001',
                userId: userId,
                service: 'Movie',
                details: 'Ocean Adventure 3D - 20:00',
                date: this.formatDate(new Date()),
                amount: 250,
                status: 'confirmed',
                seats: 1,
                bookingDate: new Date()
            },
            {
                id: 'BKG0002',
                userId: userId,
                service: 'Fitness Center',
                details: 'Yoga Class - 17:00',
                date: this.formatDate(new Date(Date.now() + 86400000)),
                amount: 400,
                status: 'confirmed',
                bookingDate: new Date()
            },
            {
                id: 'BKG0003',
                userId: userId,
                service: 'Beauty Salon',
                details: 'Manicure & Pedicure - 14:00',
                date: this.formatDate(new Date(Date.now() + 86400000)),
                amount: 600,
                status: 'pending',
                bookingDate: new Date()
            }
        ];
    },
    
    // ========== ADMIN REPORTS ==========
    getAdminReports: function() {
        return {
            totalRevenue: 145600,
            totalOrders: 156,
            totalBookings: 89,
            pendingApprovals: 12,
            activeUsers: 248,
            todayRevenue: 8900,
            topServices: [
                { name: 'Catering', revenue: 45000, orders: 89 },
                { name: 'Beauty Salon', revenue: 38000, bookings: 45 },
                { name: 'Party Hall', revenue: 30000, bookings: 8 },
                { name: 'Movie Tickets', revenue: 15600, tickets: 78 },
                { name: 'Fitness Center', revenue: 12000, sessions: 60 },
                { name: 'Stationery', revenue: 5000, items: 35 }
            ],
            recentActivity: [
                { type: 'order', action: 'New food order from Cabin A-204', time: '5 mins ago' },
                { type: 'booking', action: 'Party Hall booking pending approval', time: '12 mins ago' },
                { type: 'order', action: 'Large catering order  delivered', time: '25 mins ago' },
                { type: 'booking', action: 'Spa appointment confirmed', time: '45 mins ago' }
            ]
        };
    },
    
    // ========== HELPER FUNCTIONS ==========
    generateTimeSlots: function(startHour, endHour, durationMins) {
        const slots = [];
        for (let hour = startHour; hour < endHour; hour++) {
            for (let min = 0; min < 60; min += durationMins) {
                const timeStr = `${String(hour).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
                slots.push({
                    time: timeStr,
                    available: Math.random() > 0.3 // 70% chance of availability
                });
            }
        }
        return slots;
    },
    
    formatDate: function(date) {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return date.toLocaleDateString('en-US', options);
    },
    
    formatTime: function(date) {
        return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    },
    
    formatDateTime: function(date) {
        return `${this.formatDate(date)} ${this.formatTime(date)}`;
    }
};

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DemoDataService;
}
