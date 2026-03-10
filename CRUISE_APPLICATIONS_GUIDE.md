# Cruise Applications System Guide

## Overview
The Cruise Applications System allows users to browse upcoming cruise batches and submit applications through a comprehensive form. Admins can review, approve, or reject applications through a dedicated dashboard.

## Features

### For Users (Voyagers)
1. **Browse Upcoming Cruises**
   - View 6 upcoming cruise batches with details
   - See cruise destinations, dates, duration, and pricing
   - Check available slots for each cruise
   - Beautiful card-based display with cruise images

2. **Apply for Cruises**
   - Click "Apply Now" on any cruise card
   - Fill comprehensive application form with:
     - Personal information (name, email, phone, age, gender)
     - Number of passengers
     - Full address
     - Preferred cabin type (Interior, Ocean View, Balcony, Suite)
     - Emergency contact information
     - Special requests (optional)
   - Real-time form validation
   - Success confirmation after submission

3. **User Experience**
   - Responsive design for all devices
   - Beautiful modal-based application form
   - Easy navigation with "Upcoming Cruises" in main menu
   - Smooth animations and transitions

### For Admins
1. **Applications Dashboard**
   - Access via: `pages/admin/applications.html`
   - Real-time updates using Firebase snapshots
   - Statistics overview:
     - Total applications
     - Pending review count
     - Approved applications
     - Rejected applications

2. **Filter & Search**
   - Filter by status (Pending, Approved, Rejected)
   - Filter by cruise name
   - Search by applicant name or email
   - Real-time filtering

3. **Application Management**
   - View detailed application information
   - Approve or reject applications
   - Track review history
   - See all applicant details including:
     - Personal information
     - Cruise preferences
     - Special requests
     - Emergency contacts

4. **Application Details Modal**
   - Click "View" to see full application details
   - Complete applicant information display
   - Quick approve/reject actions from detail view
   - Organized information in sections

## File Structure

```
js/
  ├── cruise-applications.js   # Main cruise application logic
  └── admin-applications.js    # Admin dashboard for managing applications

pages/
  └── admin/
      └── applications.html    # Admin applications management page

css/
  └── style.css               # Includes all styling for cruises and forms
```

## Firebase Collections

### cruiseApplications Collection
Stores all cruise application submissions with the following fields:

```javascript
{
  cruiseId: string,              // ID of the cruise
  cruiseName: string,            // Name of the cruise
  cruiseDestination: string,     // Destination
  cruiseDepartureDate: string,   // Departure date
  applicantName: string,         // Full name
  applicantEmail: string,        // Email address
  applicantPhone: string,        // Phone number
  applicantAge: number,          // Age
  applicantGender: string,       // Gender
  numberOfPassengers: number,    // Number of passengers
  applicantAddress: string,      // Full address
  cabinType: string,            // Cabin preference
  emergencyContact: string,      // Emergency contact number
  specialRequests: string,       // Optional special requests
  applicationDate: Timestamp,    // Date of application
  status: string,               // Pending, Approved, or Rejected
  reviewed: boolean,            // Review status
  reviewedAt: Date             // Review timestamp
}
```

## How to Use

### For Users
1. Navigate to the homepage
2. Scroll down or click "Upcoming Cruises" in navigation
3. Browse available cruises
4. Click "Apply Now" on desired cruise
5. Fill out the application form completely
6. Submit and wait for approval email

### For Admins
1. Login to admin dashboard
2. Click "Cruise Applications" in sidebar navigation
3. View all applications in the table
4. Use filters to find specific applications
5. Click "View" to see full details
6. Click "Approve" or "Reject" to process applications
7. Applications update in real-time

## Upcoming Cruises Data

Currently includes 6 sample cruises:
1. **Caribbean Paradise** - 7 Days, $1,299
2. **Mediterranean Adventure** - 10 Days, $2,499
3. **Alaska Expedition** - 10 Days, $2,899
4. **Pacific Explorer** (Hawaii) - 8 Days, $1,799
5. **Norwegian Fjords** - 12 Days, $3,199
6. **South Pacific Dream** - 14 Days, $3,999

To add more cruises, edit the `upcomingCruises` array in `js/cruise-applications.js`.

## Customization

### Adding New Cruises
Edit `js/cruise-applications.js`:
```javascript
const upcomingCruises = [
    {
        id: 'cruise-007',
        name: 'Your Cruise Name',
        destination: 'Destination',
        departureDate: '2026-10-01',
        returnDate: '2026-10-10',
        duration: '9 Days',
        price: '$2,199',
        image: 'image-url',
        description: 'Description here',
        status: 'Open',
        availableSlots: 150
    }
];
```

### Styling
All styles are in `css/style.css` under sections:
- `.upcoming-cruises` - Main section styling
- `.cruise-card` - Individual cruise cards
- `.application-modal-content` - Application form modal
- `.form-group` - Form fields styling

## Security Notes

1. Form validation is implemented on both client and server side
2. Firebase security rules should be configured to:
   - Allow authenticated users to read cruise data
   - Allow any user to create applications
   - Allow only admins to update application status
   - Prevent deletion of applications

3. Recommended Firebase Security Rules:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /cruiseApplications/{application} {
      allow read: if request.auth != null;
      allow create: if true;
      allow update: if request.auth != null && 
                      get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
      allow delete: if false;
    }
  }
}
```

## Future Enhancements

Potential improvements:
1. Email notifications to applicants
2. Payment integration
3. Document upload (passport, ID)
4. Applicant portal to track application status
5. Waitlist management
6. Multi-language support
7. Advanced analytics dashboard
8. Export applications to CSV/PDF
9. Automated approval workflows
10. Integration with booking system

## Support

For issues or questions:
1. Check console for error messages
2. Verify Firebase connection
3. Ensure all required fields are filled
4. Check Firebase security rules
5. Review browser console for JavaScript errors

## Version History

- **v1.0.0** (March 2026) - Initial release
  - User application system
  - Admin review dashboard
  - Real-time updates
  - Filter and search functionality
