# 🚢 Cruise Ship Management System

A comprehensive web application for managing cruise ship operations, including catering, stationery orders, bookings, and staff management.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technologies](#technologies)
- [System Architecture](#system-architecture)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [User Roles](#user-roles)
- [Database Schema](#database-schema)
- [Testing](#testing)
- [Deployment](#deployment)
- [Optimization](#optimization)
- [Contributing](#contributing)

## 🌟 Overview

The Cruise Ship Management System is a modern, production-ready web application that streamlines cruise ship operations by enabling voyagers to book cruise trips, submit applications, place orders, and reserve facilities online, while providing staff with efficient management tools.

**Problem Solved:** Eliminates the need for passengers to physically visit multiple departments or rely on walkie-talkies for service requests, creating a seamless digital experience from initial cruise application through onboard service bookings.

## ✨ Features

### For Voyagers (Passengers)

#### Authentication & Profile
- 🔐 **Secure Authentication** - Email/password and Google Sign-In support
- 📊 **Interactive Dashboard** - View statistics, order history, and quick actions

#### Cruise Trip Management
- 🚢 **Browse Cruise Trips** - View all upcoming cruise trips with destinations and dates
- 🎫 **Book Cruise Trips** - Reserve seats with cabin type selection (Economy, Deluxe, Suite)
- 📋 **Cruise Applications** - Submit comprehensive applications to join cruise batches
- 🗓️ **Trip History** - Track bookings, applications, and cancellations

#### Onboard Services
- 🍽️ **Catering Orders** - Order snacks, food, and beverages with cart system
- 📝 **Stationery Orders** - Order gift items, chocolates, and books
- 🎬 **Movie Ticket Booking** - Book resort movie tickets with seat selection
- 💅 **Beauty Salon Booking** - Schedule beauty and wellness services
- 💪 **Fitness Center Booking** - Reserve gym equipment and time slots
- 🎉 **Party Hall Booking** - Book halls for various events (birthdays, weddings, business meetings)

#### System Features
- 📈 **Real-time Status Updates** - Track order and booking status live
- 🔍 **Diagnostics** - System health and connection monitoring

### For Admin
- ➕ **Item Management** - Add, edit, and delete items across all categories
- 📋 **Menu Maintenance** - Manage catering and service menus
- 🚢 **Cruise Trip Management** - Schedule, edit, and manage cruise trips
- 📝 **Application Review** - Review, approve, or reject cruise applications
- 📊 **Statistics Dashboard** - View application stats (pending, approved, rejected)
- 👥 **Voyager Registration** - Register new passengers
- 🔧 **System Configuration** - Access to system settings and configuration

### For Manager
- 📊 **Booking Overview** - View all bookings across departments
- 📈 **Analytics Dashboard** - Monitor facility utilization

### For Head-Cook
- 🍳 **Order Management** - View and process catering orders
- 🚚 **Dispatch Control** - Send orders to kitchen departments

### For Supervisor
- 📦 **Stationery Orders** - View and manage stationery requests
- ✅ **Delivery Management** - Issue delivery orders to departments

## 🛠️ Technologies

- **Frontend:** HTML5, CSS3 (Grid & Flexbox), Vanilla JavaScript (ES6+)
- **Backend/Database:** Firebase (Firestore, Authentication)
- **Hosting:** Firebase Hosting
- **Version Control:** Git & GitHub
- **Additional:** Service Workers (PWA), Web Storage API

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Client Layer (Browser)                   │
│  ┌──────────┬──────────┬──────────┬──────────┬──────────┐  │
│  │ Voyager  │  Admin   │ Manager  │Head-Cook │Supervisor│  │
│  └────┬─────┴────┬─────┴────┬─────┴────┬─────┴────┬─────┘  │
│       │          │          │          │          │         │
└───────┼──────────┼──────────┼──────────┼──────────┼─────────┘
        │          │          │          │          │
        └──────────┴──────────┴──────────┴──────────┘
                           │
                    ┌──────▼──────┐
                    │   Firebase   │
                    │ ┌──────────┐ │
                    │ │   Auth   │ │
                    │ └──────────┘ │
                    │ ┌──────────┐ │
                    │ │Firestore │ │
                    │ └──────────┘ │
                    │ ┌──────────┐ │
                    │ │ Logging  │ │
                    │ └──────────┘ │
                    └─────────────┘
```

## 📥 Installation

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Firebase account
- Git installed on your system

### Steps

1. **Clone the repository**
```bash
git clone https://github.com/priyankasharma1709/cruise-ship-management.git
cd cruise-ship-management
```

2. **Set up Firebase**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Enable Authentication (Email/Password)
   - Create Firestore Database
   - Get your Firebase configuration

3. **Configure Firebase**
   - Copy `js/firebase-config.template.js` to `js/firebase-config.js`
   - Add your Firebase credentials

4. **Run locally**
   - Use a local server (e.g., Live Server in VS Code)
   - Or use Python: `python -m http.server 8000`
   - Open browser at `http://localhost:8000`

## ⚙️ Configuration

### Firebase Configuration

Create `js/firebase-config.js` with your credentials:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

### Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /catering_orders/{orderId} {
      allow create: if request.auth != null;
      allow read, update: if request.auth != null;
    }
    match /cruise_trips/{tripId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.token.role == 'admin';
    }
    match /trip_bookings/{bookingId} {
      allow create: if request.auth != null;
      allow read, update: if request.auth != null;
    }
    match /cruise_applications/{applicationId} {
      allow create: if request.auth != null;
      allow read: if request.auth != null;
      allow update: if request.auth != null && request.auth.token.role == 'admin';
    }
    match /bookings/{bookingId} {
      allow create: if request.auth != null;
      allow read, update: if request.auth != null;
    }
    match /inventory/{itemId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.token.role == 'admin';
    }
  }
}
```

## 📖 Usage

### For Voyagers

1. **Sign Up/Login**
   - Navigate to the homepage
   - Click "Voyager Login"
   - Use your credentials (email/password or Google Sign-In) or register a new account

2. **Browse & Book Cruise Trips**
   - Navigate to "Cruise Trips" section
   - Browse available upcoming cruises
   - Select preferred cabin type (Economy, Deluxe, or Suite)
   - Complete booking with passenger details

3. **Apply for Cruises**
   - Navigate to "Upcoming Cruises" 
   - Click "Apply Now" on your preferred cruise
   - Fill comprehensive application form
   - Submit and track application status

4. **Place Onboard Orders**
   - Navigate to "Catering" or "Stationery" sections
   - Browse items and add to cart
   - Review and confirm order

5. **Make Facility Bookings**
   - Select the service (Movie, Beauty Salon, Fitness, Party Hall)
   - Choose date, time, and preferences
   - Confirm booking

### For Staff (Admin/Manager/Head-Cook/Supervisor)

1. **Login** with your staff credentials
2. **Access Dashboard** specific to your role
3. **Manage** cruise trips, applications, orders, bookings, or inventory as per permissions

## 👥 User Roles

| Role | Permissions | Access Level |
|------|------------|--------------|
| **Voyager** | Browse/book trips, apply for cruises, place orders, make bookings, view history | User |
| **Admin** | Full CRUD on items, manage cruise trips, review applications, manage users | Administrator |
| **Manager** | View all bookings and analytics | Read-Only Management |
| **Head-Cook** | View catering orders, update status | Department Management |
| **Supervisor** | View stationery orders, manage delivery | Department Management |

## 🗄️ Database Schema

### Collections

#### `users`
```javascript
{
  userId: string,
  email: string,
  role: string, // 'voyager', 'admin', 'manager', 'head-cook', 'supervisor'
  firstName: string,
  lastName: string,
  phone: string,
  createdAt: timestamp
}
```

#### `catering_orders`
```javascript
{
  orderId: string,
  voyagerId: string,
  items: array,
  totalAmount: number,
  status: string, // 'pending', 'processing', 'delivered'
  orderDate: timestamp,
  deliveryLocation: string
}
```

#### `bookings`
```javascript
{
  bookingId: string,
  voyagerId: string,
  type: string, // 'movie', 'beauty', 'fitness', 'party'
  date: timestamp,
  timeSlot: string,
  details: object,
  status: string
}
```

#### `inventory`
```javascript
{
  itemId: string,
  category: string, // 'catering', 'stationery'
  name: string,
  description: string,
  price: number,
  imageUrl: string,
  inStock: boolean
}
```

#### `cruise_trips`
```javascript
{
  tripId: string,
  destination: string,
  departurePort: string,
  departureDate: timestamp,
  returnDate: timestamp,
  duration: number, // days
  totalCapacity: number,
  availableSeats: number,
  pricing: {
    economy: number,
    deluxe: number,
    suite: number
  },
  description: string,
  imageUrl: string,
  status: string, // 'upcoming', 'boarding', 'sailing', 'completed'
  createdAt: timestamp
}
```

#### `trip_bookings`
```javascript
{
  bookingId: string,
  tripId: string,
  voyagerId: string,
  cabinType: string, // 'economy', 'deluxe', 'suite'
  numberOfPassengers: number,
  totalPrice: number,
  bookingDate: timestamp,
  status: string, // 'confirmed', 'cancelled', 'completed'
  passengerDetails: array
}
```

#### `cruise_applications`
```javascript
{
  applicationId: string,
  cruiseId: string,
  cruiseName: string,
  applicantName: string,
  email: string,
  phone: string,
  age: number,
  gender: string,
  numberOfPassengers: number,
  address: object,
  cabinType: string,
  emergencyContact: object,
  specialRequests: string,
  status: string, // 'pending', 'approved', 'rejected'
  submittedAt: timestamp,
  reviewedAt: timestamp,
  reviewedBy: string
}
```

#### `activity_logs`
```javascript
{
  logId: string,
  userId: string,
  action: string,
  timestamp: timestamp,
  details: object,
  ipAddress: string
}
```

## 🧪 Testing

### Test Cases

#### Authentication Tests
- ✅ User registration with valid credentials
- ✅ Login with email/password
- ✅ Login with Google Sign-In
- ✅ Login failure with incorrect credentials
- ✅ Password reset functionality
- ✅ Session persistence

#### Voyager Module Tests
- ✅ Browse available cruise trips
- ✅ Book cruise trip with cabin selection
- ✅ Submit cruise application
- ✅ Cancel trip bookings
- ✅ Place catering order
- ✅ Add items to cart
- ✅ Book movie tickets with seat selection
- ✅ Schedule fitness center slot
- ✅ Book party hall
- ✅ View order and booking history

#### Admin Module Tests
- ✅ Add new menu item
- ✅ Edit existing item
- ✅ Delete item
- ✅ Schedule new cruise trip
- ✅ Edit cruise trip details
- ✅ Review cruise applications
- ✅ Approve/reject applications
- ✅ Register new voyager
- ✅ View application statistics

#### Manager Module Tests
- ✅ View all bookings
- ✅ Filter bookings by date/type
- ✅ Export booking reports

### Running Tests

```bash
# Manual testing checklist provided in /tests/manual-test-cases.md
# For automated testing, integrate Jest or Mocha in future versions
```

## 🚀 Deployment

### Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase in project
firebase init

# Deploy
firebase deploy
```

### Alternative Hosting Options

- **Netlify:** Connect GitHub repo for automatic deployments
- **Vercel:** Import project and deploy
- **GitHub Pages:** For static hosting

### Environment Setup

1. Production builds should minify CSS/JS
2. Enable HTTPS
3. Configure CDN for static assets
4. Set up monitoring and analytics

## ⚡ Optimization

### Code Level
- **Minification:** CSS and JS files minified for production
- **Code Splitting:** Modular JavaScript loaded on demand
- **Lazy Loading:** Images and components loaded as needed
- **Debouncing:** Search and filter inputs optimized

### Architecture Level
- **Firestore Indexing:** Composite indexes for complex queries
- **Caching:** Service Workers cache static assets
- **Database Reads:** Optimized queries to minimize reads
- **Real-time Listeners:** Used selectively to reduce costs

### Performance Metrics
- **First Contentful Paint (FCP):** < 1.5s
- **Time to Interactive (TTI):** < 3.5s
- **Lighthouse Score:** 90+

## 📝 Logging

All user actions are logged to Firestore `activity_logs` collection:

- User authentication events (login, logout, registration)
- Cruise trip bookings and cancellations
- Cruise application submissions
- Order placements (catering, stationery)
- Facility booking creations
- Admin actions (CRUD operations, application reviews)
- System errors and warnings

Example log entry:
```javascript
{
  logId: "log_123456",
  userId: "voyager_001",
  action: "TRIP_BOOKED",
  timestamp: "2026-03-10T10:30:00Z",
  details: {
    tripId: "trip_456",
    destination: "Caribbean",
    cabinType: "deluxe",
    passengers: 2
  }
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

Priyanka Sharma - [GitHub Profile](https://github.com/priyankasharma1709)

## 📞 Support

For issues and questions:
- Open an issue on GitHub
- Email: support@cruisemanagement.com

## 🙏 Acknowledgments

- Firebase for backend infrastructure
- Modern CSS Grid for responsive layouts
- Open source community for inspiration

---

**Project Status:** ✅ Active Development | 🚀 Production Ready

**Last Updated:** January 11, 2026
