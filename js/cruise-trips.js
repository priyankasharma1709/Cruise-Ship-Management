/*
   CRUISE TRIPS MODULE
   Handles cruise trip scheduling, management, and booking
*/

class CruiseTripsManager {
    constructor() {
        this.db = null;
        this.auth = null;
        this.currentUser = null;
    }

    // Initialize Firebase references
    initialize(db, auth) {
        this.db = db;
        this.auth = auth;
        this.currentUser = auth?.currentUser || null;
        console.log('🚢 CruiseTripsManager initialized:', {
            hasFirebase: !!db,
            hasAuth: !!auth,
            mode: db ? 'Firebase' : 'LocalStorage/Demo'
        });
    }

    // Add new cruise trip (Admin only)
    async addCruiseTrip(tripData) {
        try {
            const trip = {
                tripName: tripData.tripName,
                destination: tripData.destination,
                departurePort: tripData.departurePort,
                arrivalPort: tripData.arrivalPort || tripData.departurePort,
                departureDate: tripData.departureDate,
                returnDate: tripData.returnDate,
                duration: this.calculateDuration(tripData.departureDate, tripData.returnDate),
                totalCapacity: parseInt(tripData.totalCapacity),
                bookedSeats: 0,
                availableSeats: parseInt(tripData.totalCapacity),
                price: {
                    economy: parseFloat(tripData.priceEconomy),
                    deluxe: parseFloat(tripData.priceDeluxe),
                    suite: parseFloat(tripData.priceSuite)
                },
                description: tripData.description || '',
                highlights: tripData.highlights || [],
                amenities: tripData.amenities || [],
                status: 'upcoming', // upcoming, ongoing, completed, cancelled
                createdAt: new Date().toISOString(),
                createdBy: this.auth?.currentUser?.email || 'admin',
                updatedAt: new Date().toISOString()
            };

            // Demo mode - store in localStorage
            if (!window.firebase || !this.db) {
                const trips = this.getLocalTrips();
                trip.id = 'TRIP_' + Date.now();
                trips.push(trip);
                localStorage.setItem('cruise_trips', JSON.stringify(trips));
                console.log('Trip added to localStorage:', trip.id);
                return trip.id;
            }

            // Firebase mode
            const docRef = await this.db.collection('cruise_trips').add(trip);
            console.log('Trip added to Firestore:', docRef.id);
            return docRef.id;

        } catch (error) {
            console.error('Error adding cruise trip:', error);
            throw error;
        }
    }

    // Get all cruise trips
    async getAllTrips(filters = {}) {
        try {
            // Demo mode
            if (!window.firebase || !this.db) {
                let trips = this.getLocalTrips();
                
                // Apply filters
                if (filters.status) {
                    trips = trips.filter(t => t.status === filters.status);
                }
                if (filters.upcoming) {
                    const today = new Date().toISOString().split('T')[0];
                    trips = trips.filter(t => t.departureDate >= today);
                }
                
                return trips.sort((a, b) => 
                    new Date(a.departureDate) - new Date(b.departureDate)
                );
            }

            // Firebase mode
            let query = this.db.collection('cruise_trips');
            
            if (filters.status) {
                query = query.where('status', '==', filters.status);
            }
            
            query = query.orderBy('departureDate', 'asc');
            
            const snapshot = await query.get();
            const trips = [];
            snapshot.forEach(doc => {
                trips.push({ id: doc.id, ...doc.data() });
            });
            
            return trips;

        } catch (error) {
            console.error('Error getting trips:', error);
            return [];
        }
    }

    // Get single trip by ID
    async getTrip(tripId) {
        try {
            // Demo mode
            if (!window.firebase || !this.db) {
                const trips = this.getLocalTrips();
                return trips.find(t => t.id === tripId);
            }

            // Firebase mode
            const doc = await this.db.collection('cruise_trips').doc(tripId).get();
            if (doc.exists) {
                return { id: doc.id, ...doc.data() };
            }
            return null;

        } catch (error) {
            console.error('Error getting trip:', error);
            return null;
        }
    }

    // Book a cruise trip
    async bookTrip(tripId, bookingData) {
        try {
            const trip = await this.getTrip(tripId);
            
            if (!trip) {
                throw new Error('Trip not found');
            }

            if (trip.availableSeats < bookingData.passengers) {
                throw new Error('Not enough available seats');
            }

            const booking = {
                tripId: tripId,
                tripName: trip.tripName,
                userId: this.auth.currentUser?.uid || bookingData.userId,
                userEmail: this.auth.currentUser?.email || bookingData.email,
                userName: bookingData.name,
                passengers: parseInt(bookingData.passengers),
                cabinType: bookingData.cabinType, // economy, deluxe, suite
                totalPrice: this.calculateBookingPrice(trip, bookingData.cabinType, bookingData.passengers),
                specialRequests: bookingData.specialRequests || '',
                contactPhone: bookingData.phone,
                emergencyContact: bookingData.emergencyContact || '',
                status: 'confirmed', // confirmed, pending, cancelled
                bookingDate: new Date().toISOString(),
                departureDate: trip.departureDate,
                returnDate: trip.returnDate,
                paymentStatus: 'pending' // pending, paid, refunded
            };

            // Demo mode
            if (!window.firebase || !this.db) {
                const bookings = this.getLocalBookings();
                booking.id = 'BOOKING_' + Date.now();
                bookings.push(booking);
                localStorage.setItem('trip_bookings', JSON.stringify(bookings));

                // Update trip availability
                const trips = this.getLocalTrips();
                const tripIndex = trips.findIndex(t => t.id === tripId);
                if (tripIndex !== -1) {
                    trips[tripIndex].bookedSeats += booking.passengers;
                    trips[tripIndex].availableSeats -= booking.passengers;
                    localStorage.setItem('cruise_trips', JSON.stringify(trips));
                }

                console.log('Booking created:', booking.id);
                return booking;
            }

            // Firebase mode
            const bookingRef = await this.db.collection('trip_bookings').add(booking);
            
            // Update trip availability
            await this.db.collection('cruise_trips').doc(tripId).update({
                bookedSeats: trip.bookedSeats + booking.passengers,
                availableSeats: trip.availableSeats - booking.passengers,
                updatedAt: new Date().toISOString()
            });

            console.log('Booking created in Firestore:', bookingRef.id);
            return { id: bookingRef.id, ...booking };

        } catch (error) {
            console.error('Error booking trip:', error);
            throw error;
        }
    }

    // Get user's bookings
    async getUserBookings(userId) {
        try {
            // Demo mode
            if (!window.firebase || !this.db) {
                const bookings = this.getLocalBookings();
                return bookings.filter(b => b.userId === userId);
            }

            // Firebase mode
            const snapshot = await this.db.collection('trip_bookings')
                .where('userId', '==', userId)
                .orderBy('bookingDate', 'desc')
                .get();

            const bookings = [];
            snapshot.forEach(doc => {
                bookings.push({ id: doc.id, ...doc.data() });
            });

            return bookings;

        } catch (error) {
            console.error('Error getting user bookings:', error);
            return [];
        }
    }

    // Cancel booking
    async cancelBooking(bookingId) {
        try {
            // Demo mode
            if (!window.firebase || !this.db) {
                const bookings = this.getLocalBookings();
                const bookingIndex = bookings.findIndex(b => b.id === bookingId);
                
                if (bookingIndex !== -1) {
                    const booking = bookings[bookingIndex];
                    booking.status = 'cancelled';
                    
                    // Restore trip availability
                    const trips = this.getLocalTrips();
                    const tripIndex = trips.findIndex(t => t.id === booking.tripId);
                    if (tripIndex !== -1) {
                        trips[tripIndex].bookedSeats -= booking.passengers;
                        trips[tripIndex].availableSeats += booking.passengers;
                        localStorage.setItem('cruise_trips', JSON.stringify(trips));
                    }
                    
                    localStorage.setItem('trip_bookings', JSON.stringify(bookings));
                    return true;
                }
                return false;
            }

            // Firebase mode
            const bookingDoc = await this.db.collection('trip_bookings').doc(bookingId).get();
            if (!bookingDoc.exists) {
                throw new Error('Booking not found');
            }

            const booking = bookingDoc.data();
            
            // Update booking status
            await this.db.collection('trip_bookings').doc(bookingId).update({
                status: 'cancelled',
                cancelledAt: new Date().toISOString()
            });

            // Restore trip availability
            const tripDoc = await this.db.collection('cruise_trips').doc(booking.tripId).get();
            if (tripDoc.exists) {
                const trip = tripDoc.data();
                await this.db.collection('cruise_trips').doc(booking.tripId).update({
                    bookedSeats: trip.bookedSeats - booking.passengers,
                    availableSeats: trip.availableSeats + booking.passengers,
                    updatedAt: new Date().toISOString()
                });
            }

            return true;

        } catch (error) {
            console.error('Error cancelling booking:', error);
            throw error;
        }
    }

    // Update trip
    async updateTrip(tripId, updates) {
        try {
            updates.updatedAt = new Date().toISOString();

            // Demo mode
            if (!window.firebase || !this.db) {
                const trips = this.getLocalTrips();
                const tripIndex = trips.findIndex(t => t.id === tripId);
                if (tripIndex !== -1) {
                    trips[tripIndex] = { ...trips[tripIndex], ...updates };
                    localStorage.setItem('cruise_trips', JSON.stringify(trips));
                    return true;
                }
                return false;
            }

            // Firebase mode
            await this.db.collection('cruise_trips').doc(tripId).update(updates);
            return true;

        } catch (error) {
            console.error('Error updating trip:', error);
            throw error;
        }
    }

    // Delete trip
    async deleteTrip(tripId) {
        try {
            // Demo mode
            if (!window.firebase || !this.db) {
                let trips = this.getLocalTrips();
                trips = trips.filter(t => t.id !== tripId);
                localStorage.setItem('cruise_trips', JSON.stringify(trips));
                return true;
            }

            // Firebase mode
            await this.db.collection('cruise_trips').doc(tripId).delete();
            return true;

        } catch (error) {
            console.error('Error deleting trip:', error);
            throw error;
        }
    }

    // Helper: Calculate duration in days
    calculateDuration(startDate, endDate) {
        const start = new Date(startDate);
        const end = new Date(endDate);
        return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    }

    // Helper: Calculate booking price
    calculateBookingPrice(trip, cabinType, passengers) {
        const pricePerPerson = trip.price[cabinType] || trip.price.economy;
        return pricePerPerson * passengers;
    }

    // Helper: Get trips from localStorage
    getLocalTrips() {
        const stored = localStorage.getItem('cruise_trips');
        if (stored) {
            return JSON.parse(stored);
        }
        // Return demo data
        return this.getDemoTrips();
    }

    // Helper: Get bookings from localStorage
    getLocalBookings() {
        const stored = localStorage.getItem('trip_bookings');
        return stored ? JSON.parse(stored) : [];
    }

    // Demo data
    getDemoTrips() {
        return [
            {
                id: 'TRIP_001',
                tripName: 'Caribbean Paradise',
                destination: 'Caribbean Islands',
                departurePort: 'Miami, USA',
                arrivalPort: 'Miami, USA',
                departureDate: '2026-04-15',
                returnDate: '2026-04-22',
                duration: 7,
                totalCapacity: 2000,
                bookedSeats: 350,
                availableSeats: 1650,
                price: { economy: 1200, deluxe: 2500, suite: 5000 },
                description: 'Experience the beauty of Caribbean islands with crystal clear waters and white sandy beaches.',
                highlights: ['Beach excursions', 'Snorkeling', 'Island hopping', 'Tropical dining'],
                amenities: ['Pool', 'Spa', 'Casino', 'Theater', 'Gym'],
                status: 'upcoming',
                createdAt: '2026-03-01T10:00:00.000Z'
            },
            {
                id: 'TRIP_002',
                tripName: 'Mediterranean Dreams',
                destination: 'Mediterranean Coast',
                departurePort: 'Barcelona, Spain',
                arrivalPort: 'Barcelona, Spain',
                departureDate: '2026-05-10',
                returnDate: '2026-05-20',
                duration: 10,
                totalCapacity: 2500,
                bookedSeats: 800,
                availableSeats: 1700,
                price: { economy: 1800, deluxe: 3500, suite: 7000 },
                description: 'Explore ancient cities, stunning coastlines, and Mediterranean culture.',
                highlights: ['Historic sites', 'Wine tasting', 'Coastal towns', 'Local cuisine'],
                amenities: ['Pool', 'Spa', 'Casino', 'Theater', 'Gym', 'Library'],
                status: 'upcoming',
                createdAt: '2026-03-02T10:00:00.000Z'
            },
            {
                id: 'TRIP_003',
                tripName: 'Alaska Adventure',
                destination: 'Alaska & Canada',
                departurePort: 'Seattle, USA',
                arrivalPort: 'Seattle, USA',
                departureDate: '2026-06-05',
                returnDate: '2026-06-12',
                duration: 7,
                totalCapacity: 1800,
                bookedSeats: 200,
                availableSeats: 1600,
                price: { economy: 1500, deluxe: 3000, suite: 6000 },
                description: 'Witness glaciers, wildlife, and breathtaking natural beauty of Alaska.',
                highlights: ['Glacier viewing', 'Wildlife watching', 'Northern nature', 'Adventure tours'],
                amenities: ['Heated pool', 'Spa', 'Observatory', 'Theater', 'Gym'],
                status: 'upcoming',
                createdAt: '2026-03-03T10:00:00.000Z'
            }
        ];
    }
}

// Create global instance
const cruiseTripsManager = new CruiseTripsManager();

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = cruiseTripsManager;
}
