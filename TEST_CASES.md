# 🧪 Test Cases - Cruise Ship Management System

## Table of Contents
- [Testing Strategy](#testing-strategy)
- [Authentication Tests](#authentication-tests)
- [Voyager Module Tests](#voyager-module-tests)
- [Admin Module Tests](#admin-module-tests)
- [Manager Module Tests](#manager-module-tests)
- [Integration Tests](#integration-tests)
- [Performance Tests](#performance-tests)
- [Security Tests](#security-tests)

---

## Testing Strategy

### Testing Levels
1. **Unit Testing** - Individual function testing
2. **Integration Testing** - Module interaction testing
3. **System Testing** - End-to-end workflow testing
4. **UAT** - User acceptance testing

### Testing Tools
- **Manual Testing** - Primary method for this project
- **Browser DevTools** - Network, Console, Performance
- **Firebase Emulator** - Local testing environment
- **Lighthouse** - Performance and accessibility audits

---

## Authentication Tests

### TC-AUTH-001: User Registration (Voyager)

**Objective**: Verify voyager can register successfully

**Preconditions**: None

**Test Steps**:
1. Navigate to voyager signup page
2. Enter valid email: `test@voyager.com`
3. Enter password: `Test@123`
4. Enter first name: `John`
5. Enter last name: `Doe`
6. Click "Sign Up"

**Expected Result**:
- Account created successfully
- User redirected to dashboard
- Welcome notification displayed
- User data stored in Firestore

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

### TC-AUTH-002: User Login (Voyager)

**Objective**: Verify voyager can login with valid credentials

**Test Steps**:
1. Navigate to `pages/voyager/login.html`
2. Enter email: `demo@voyager.com`
3. Enter password: `demo123`
4. Click "Sign In"

**Expected Result**:
- Login successful
- Redirect to dashboard
- User info displayed in header
- Session stored in localStorage

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

### TC-AUTH-003: Invalid Login Credentials

**Objective**: Verify proper error handling for invalid credentials

**Test Steps**:
1. Navigate to voyager login
2. Enter email: `invalid@test.com`
3. Enter password: `wrongpassword`
4. Click "Sign In"

**Expected Result**:
- Error message displayed
- User remains on login page
- No session created

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

### TC-AUTH-004: Password Visibility Toggle

**Objective**: Verify password can be shown/hidden

**Test Steps**:
1. Navigate to login page
2. Enter password in password field
3. Click eye icon

**Expected Result**:
- Password becomes visible
- Icon changes
- Click again to hide

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

### TC-AUTH-005: Remember Me Functionality

**Objective**: Verify remember me persists session

**Test Steps**:
1. Login with "Remember me" checked
2. Close browser
3. Reopen browser
4. Navigate to dashboard

**Expected Result**:
- User still logged in
- No re-authentication required
- Session persists

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

### TC-AUTH-006: Logout

**Objective**: Verify user can logout successfully

**Test Steps**:
1. Login as voyager
2. Navigate to dashboard
3. Click "Logout" button
4. Confirm logout

**Expected Result**:
- User logged out
- Redirect to login page
- Session cleared
- Cannot access dashboard without login

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

### TC-AUTH-007: Google Sign-In

**Objective**: Verify Google authentication works

**Test Steps**:
1. Navigate to login page
2. Click "Continue with Google"
3. Select Google account
4. Authorize application

**Expected Result**:
- Login successful via Google
- User redirected to dashboard
- Account created/linked

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail ⬜ N/A (if not configured)

---

## Voyager Module Tests

### TC-VOY-001: View Dashboard Overview

**Objective**: Verify dashboard displays correct information

**Test Steps**:
1. Login as voyager
2. View dashboard overview section

**Expected Result**:
- Stats displayed (orders, bookings, spent)
- Quick actions available
- Recent activity shown
- Welcome message with name

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

### TC-VOY-002: Add Item to Cart

**Objective**: Verify item can be added to cart

**Test Steps**:
1. Navigate to Catering section
2. Click "Add to Cart" on Cheeseburger
3. View cart summary

**Expected Result**:
- Item added to cart
- Cart count increases
- Notification displayed
- Cart summary updated

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

### TC-VOY-003: Place Catering Order

**Objective**: Verify catering order can be placed

**Test Steps**:
1. Add items to cart (2x Burger, 1x Pizza)
2. Click "Checkout"
3. Review order details
4. Confirm order

**Expected Result**:
- Order placed successfully
- Order ID generated
- Confirmation notification
- Cart cleared
- Order appears in "My Orders"
- Activity logged

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

### TC-VOY-004: View Order History

**Objective**: Verify user can view past orders

**Test Steps**:
1. Navigate to "My Orders"
2. View order list

**Expected Result**:
- All orders displayed
- Order details shown (ID, items, total, status)
- Orders sorted by date (newest first)

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

### TC-VOY-005: Book Movie Ticket

**Objective**: Verify movie ticket booking

**Test Steps**:
1. Navigate to Movie Tickets
2. Select movie
3. Choose date and time
4. Select seats
5. Confirm booking

**Expected Result**:
- Booking successful
- Confirmation displayed
- Ticket details available
- Booking appears in "My Bookings"

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

### TC-VOY-006: Book Fitness Center

**Objective**: Verify fitness center reservation

**Test Steps**:
1. Navigate to Fitness Center
2. Select date
3. Choose time slot
4. Select equipment
5. Confirm booking

**Expected Result**:
- Reservation successful
- Time slot marked as booked
- Confirmation email/notification
- Appears in bookings

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

### TC-VOY-007: Book Party Hall

**Objective**: Verify party hall booking

**Test Steps**:
1. Navigate to Party Hall
2. Select hall type (Birthday/Wedding/Business)
3. Choose date and time
4. Enter guest count
5. Add special requirements
6. Confirm booking

**Expected Result**:
- Booking successful
- Hall reserved for selected time
- Booking details saved

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

### TC-VOY-008: Order Stationery Items

**Objective**: Verify stationery order process

**Test Steps**:
1. Navigate to Stationery section
2. Add items (Chocolates, Book)
3. Place order

**Expected Result**:
- Order placed successfully
- Order appears in "My Orders"
- Category: stationery

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

### TC-VOY-009: Navigation Between Sections

**Objective**: Verify smooth navigation

**Test Steps**:
1. Click each menu item
2. Verify content changes

**Expected Result**:
- Correct section displayed
- Active menu item highlighted
- Page title updated
- Smooth transition animation

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

### TC-VOY-010: Search Functionality

**Objective**: Verify search works

**Test Steps**:
1. Enter "burger" in search box
2. Press Enter

**Expected Result**:
- Search results displayed
- Relevant items shown
- Can clear search

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

## Admin Module Tests

### TC-ADM-001: Admin Login

**Objective**: Verify admin can login

**Test Steps**:
1. Navigate to admin login
2. Enter credentials: `admin@cruise.com` / `admin123`
3. Click Sign In

**Expected Result**:
- Login successful
- Redirect to admin dashboard
- Admin privileges available

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

### TC-ADM-002: Add Inventory Item

**Objective**: Verify admin can add menu item

**Test Steps**:
1. Navigate to Inventory Management
2. Click "Add Item"
3. Enter details:
   - Name: "Veggie Burger"
   - Category: "Catering"
   - Price: $12.00
   - Description: "Healthy vegetarian option"
4. Click Save

**Expected Result**:
- Item added to inventory
- Item appears in catering menu
- Success notification

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

### TC-ADM-003: Edit Inventory Item

**Objective**: Verify admin can edit item

**Test Steps**:
1. Select existing item
2. Click "Edit"
3. Modify price to $15.00
4. Click Update

**Expected Result**:
- Item updated
- New price reflected
- Update timestamp recorded

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

### TC-ADM-004: Delete Inventory Item

**Objective**: Verify admin can delete item

**Test Steps**:
1. Select item
2. Click "Delete"
3. Confirm deletion

**Expected Result**:
- Item removed from inventory
- Item no longer visible to voyagers
- Deletion logged

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

### TC-ADM-005: Register New Voyager

**Objective**: Verify admin can register users

**Test Steps**:
1. Navigate to User Management
2. Click "Add Voyager"
3. Enter details
4. Set initial password
5. Click Register

**Expected Result**:
- Voyager account created
- Credentials sent via email
- Account appears in user list

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

## Manager Module Tests

### TC-MGR-001: View All Bookings

**Objective**: Verify manager can see all bookings

**Test Steps**:
1. Login as manager
2. Navigate to Bookings Overview

**Expected Result**:
- All bookings displayed
- Can filter by type, date
- Can search bookings
- Export option available

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

### TC-MGR-002: Generate Reports

**Objective**: Verify report generation

**Test Steps**:
1. Navigate to Reports
2. Select date range
3. Choose report type
4. Click Generate

**Expected Result**:
- Report generated
- Data accurate
- Can export as PDF/Excel

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

### TC-MGR-003: View Analytics Dashboard

**Objective**: Verify analytics display

**Test Steps**:
1. View manager dashboard

**Expected Result**:
- Charts and graphs displayed
- Metrics updated in real-time
- Revenue, bookings, popular items shown

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

## Integration Tests

### TC-INT-001: End-to-End Order Flow

**Objective**: Test complete order workflow

**Test Steps**:
1. Voyager places catering order
2. Head cook receives order
3. Head cook processes order
4. Order marked as delivered
5. Voyager sees status update

**Expected Result**:
- Order flows through all stages
- All parties notified
- Status updates in real-time

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

### TC-INT-002: Firebase Data Sync

**Objective**: Verify data syncs across sessions

**Test Steps**:
1. Place order in one browser
2. Open dashboard in different browser
3. Check if order appears

**Expected Result**:
- Data synced via Firebase
- Order visible in both sessions

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

## Performance Tests

### TC-PERF-001: Page Load Time

**Objective**: Measure page load performance

**Test Steps**:
1. Open browser DevTools
2. Navigate to homepage
3. Check Network tab

**Expected Result**:
- Load time < 3 seconds
- First Contentful Paint < 1.5s
- Time to Interactive < 3.5s

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

### TC-PERF-002: Lighthouse Audit

**Objective**: Run Lighthouse performance audit

**Test Steps**:
1. Open Chrome DevTools
2. Run Lighthouse audit
3. Review scores

**Expected Result**:
- Performance: > 90
- Accessibility: > 90
- Best Practices: > 90
- SEO: > 90

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

## Security Tests

### TC-SEC-001: Unauthorized Access Prevention

**Objective**: Verify protected routes

**Test Steps**:
1. Logout
2. Try to access `pages/voyager/dashboard.html` directly

**Expected Result**:
- Access denied
- Redirect to login page

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

### TC-SEC-002: Firebase Security Rules

**Objective**: Test Firestore security

**Test Steps**:
1. Try to read another user's orders

**Expected Result**:
- Permission denied
- Error logged

**Actual Result**: ___________

**Status**: ⬜ Pass ⬜ Fail

---

## Cross-Browser Testing

### Browsers to Test
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile Chrome (Android)
- ✅ Mobile Safari (iOS)

### Responsive Testing

**Breakpoints**:
- Desktop: 1920x1080
- Laptop: 1366x768
- Tablet: 768x1024
- Mobile: 375x667

---

## Test Execution Summary

**Total Test Cases**: 35
**Passed**: ___
**Failed**: ___
**Blocked**: ___
**Not Executed**: ___

**Pass Rate**: ____%

---

## Bug Tracking Template

```
Bug ID: BUG-001
Title: [Brief description]
Severity: Critical / Major / Minor / Trivial
Priority: P1 / P2 / P3
Steps to Reproduce:
1. 
2. 
3. 
Expected Result: 
Actual Result: 
Environment: [Browser, OS]
Assigned To: 
Status: Open / In Progress / Fixed / Closed
```

---

**Test Plan Version**: 1.0
**Last Updated**: January 11, 2026
**Tester**: ___________
**Test Date**: ___________
