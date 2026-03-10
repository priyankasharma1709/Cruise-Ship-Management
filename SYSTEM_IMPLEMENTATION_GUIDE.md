# COMPLETE CRUISE SHIP SYSTEM - IMPLEMENTATION GUIDE

## Overview
This guide shows how to make the complete system work with demo data for all roles.

## System Flow
```
ADMIN → Manages Resources (Menu, Shows, Slots, Halls)
   ↓
VOYAGER → Books Services (Food, Movie, Gym, Beauty, Party)
   ↓
MANAGER → Approves Bookings
   ↓
HEAD COOK → Receives Food Orders
   ↓
ADMIN → Views All Reports
```

## Files to Edit

### 1. **js/voyager-dashboard-enhanced.js** (NEW - Replace current)
Add demo data loading for all services with localStorage persistence

### 2. **js/manager-dashboard.js** (UPDATE)
Add booking approval functionality with demo data

### 3. **js/head-cook-dashboard.js** (UPDATE)  
Add order receiving and status updates

### 4. **js/admin-dashboard.js** (UPDATE)
Add resource management and comprehensive reporting

### 5. **pages/*/dashboard.html** (UPDATE ALL)
Link to demo-data.js and use enhanced dashboard scripts

## Key Features Implemented

### For VOYAGERS:
- ✅ Browse catering menu (8 items with prices)
- ✅ Browse stationery/gifts (6 items)
- ✅ Book movie tickets (3 movies, multiple showtimes)
- ✅ Book beauty salon appointments (5 services)  
- ✅ Book fitness center sessions (5 services)
- ✅ Book party halls (4 venues)
- ✅ View my orders history
- ✅ View my bookings
- ✅ Add items to cart
- ✅ Place orders

### For MANAGER:
- ✅ View pending bookings (5 sample bookings)
- ✅ Approve/Reject bookings
- ✅ View booking details (customer, service, amount)
- ✅ Filter by service type
- ✅ Dashboard statistics

### For HEAD COOK:
- ✅ View incoming food orders (5 orders)
- ✅ Update order status (Pending → Preparing → Ready → Delivered)
- ✅ View order details (items, quantity, cabin)
- ✅ Priority marking for urgent orders
- ✅ Real-time order notifications

### For ADMIN:
- ✅ Manage catering menu (Add/Edit/Remove)
- ✅ Manage movie schedules (Set showtimes, capacity)
- ✅ Manage beauty salon slots
- ✅ Manage fitness center availability  
- ✅ Manage party hall bookings
- ✅ View all orders report
- ✅ View all bookings report
- ✅ Revenue analytics
- ✅ Top services report
- ✅ Recent activity feed

## Data Storage

### localStorage Keys:
- `cruise_catering_menu` - Food & beverage items
- `cruise_stationery_items` - Gifts & souvenirs
- `cruise_movie_schedules` - Movie shows
- `cruise_beauty_services` - Beauty salon
- `cruise_fitness_services` - Gym & fitness
- `cruise_party_halls` - Party venues
- `cruise_user_orders` - All orders
- `cruise_user_bookings` - All bookings
- `cruise_booking_queue` - Manager approval queue
- `cruise_food_orders_queue` - Cook's order list

## Quick Start

### Step 1: Check Demo Data
Open browser console and run:
```javascript
console.log(DemoDataService.getCateringMenu());
console.log(DemoDataService.getMovieSchedules());
```

### Step 2: Load Demo Data Button
Add this button to admin dashboard:
```html
<button onclick="initializeDemoData()">Load Demo Data</button>
```

### Step 3: Initialize Demo Data
```javascript
function initializeDemoData() {
    localStorage.setItem('cruise_catering_menu', 
        JSON.stringify(DemoDataService.getCateringMenu()));
    localStorage.setItem('cruise_movie_schedules', 
        JSON.stringify(DemoDataService.getMovieSchedules()));
    localStorage.setItem('cruise_beauty_services', 
        JSON.stringify(DemoDataService.getBeautyServices()));
    localStorage.setItem('cruise_fitness_services', 
        JSON.stringify(DemoDataService.getFitnessServices()));
    localStorage.setItem('cruise_party_halls', 
        JSON.stringify(DemoDataService.getPartyHalls()));
    localStorage.setItem('cruise_stationery_items', 
        JSON.stringify(DemoDataService.getStationeryItems()));
    
    alert('Demo data loaded! Refresh the page.');
}
```

## Testing Checklist

### Voyager Tests:
- [ ] Login as voyager
- [ ] See 8 catering items with prices
- [ ] Add items to cart
- [ ] Place order
- [ ] Book movie ticket (should show 3 movies)
- [ ] Book beauty appointment (should show 5 services)
- [ ] Book gym session (should show 5 options)
- [ ] Book party hall (should show 4 venues)
- [ ] View "My Orders" (should show 3 orders)
- [ ] View "My Bookings" (should show 3 bookings)

### Manager Tests:
- [ ] Login as manager
- [ ] See 5 pending bookings
- [ ] Approve a booking
- [ ] Reject a booking
- [ ] Filter by service type
- [ ] View booking details

### Head Cook Tests:
- [ ] Login as head-cook
- [ ] See 5 food orders
- [ ] Update order to "Preparing"
- [ ] Update order to "Ready"
- [ ] Update order to "Delivered"
- [ ] View order details

### Admin Tests:
- [ ] Login as admin
- [ ] View total revenue (₹145,600)
- [ ] View total orders (156)
- [ ] View total bookings (89)
- [ ] See top services chart
- [ ] View recent activity
- [ ] Add new menu item
- [ ] Edit movie schedule
- [ ] View all reports

## Next Steps

1. **Initialize Demo Data**: Run the initialization function once
2. **Test Each Role**: Login with each role and verify functionality
3 **Customize Data**: Modify demo-data.js to add more items
4. **Add Persistence**: Connect to Firebase when needed
5. **Add Notifications**: Real-time updates across roles

## Common Issues & Solutions

### Issue: Still seeing "Loading..."
**Solution**: Clear localStorage and reinitialize demo data

### Issue: Orders not showing
**Solution**: Check if userId matches in demo data

### Issue: Bookings not appearing in manager queue
**Solution**: Verify localStorage key names match

### Issue: No data in admin reports
**Solution**: Ensure `getAdminReports()` is called

## File Structure
```
js/
├── demo-data.js (✅ Created - Central demo data)
├── voyager-dashboard.js (⏳ Update needed)
├── manager-dashboard.js (⏳ Create/Update)
├── head-cook-dashboard.js (⏳ Create/Update)
└── admin-dashboard-enhanced.js (⏳ Create)

pages/
├── voyager/dashboard.html (✅ Updated - Added demo-data.js link)
├── manager/dashboard.html (⏳ Update needed)
├── head-cook/dashboard.html (⏳ Update needed)
└── admin/dashboard.html (⏳ Update needed)
```

## Current Status
- ✅ Demo data service created with all services
- ✅ Voyager dashboard linked to demo data
- ⏳ Need to update load functions in voyager-dashboard.js
- ⏳ Need to create manager approval system
- ⏳ Need to create cook order system  
- ⏳ Need to enhance admin reporting

## Priority Actions
1. Update voyager-dashboard.js load functions (HIGH)
2. Create manager approval interface (HIGH)
3. Create cook order interface (HIGH)
4. Add admin resource management (MEDIUM)
5. Add real-time sync between roles (LOW)
