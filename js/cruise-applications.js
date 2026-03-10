// Cruise Applications System
import { db } from './firebase-config.js';
import { collection, addDoc, getDocs, query, orderBy, Timestamp } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';

// Sample cruise data (can be fetched from Firebase in production)
const upcomingCruises = [
    {
        id: 'cruise-001',
        name: 'Caribbean Paradise',
        destination: 'Caribbean Islands',
        departureDate: '2026-04-15',
        returnDate: '2026-04-22',
        duration: '7 Days',
        price: '$1,299',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&auto=format',
        description: 'Explore the stunning Caribbean islands with crystal-clear waters and pristine beaches.',
        status: 'Open',
        availableSlots: 150
    },
    {
        id: 'cruise-002',
        name: 'Mediterranean Adventure',
        destination: 'Mediterranean Coast',
        departureDate: '2026-05-10',
        returnDate: '2026-05-20',
        duration: '10 Days',
        price: '$2,499',
        image: 'https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=800&auto=format',
        description: 'Discover ancient cities and beautiful coastlines across the Mediterranean Sea.',
        status: 'Open',
        availableSlots: 200
    },
    {
        id: 'cruise-003',
        name: 'Alaska Expedition',
        destination: 'Alaska & Inside Passage',
        departureDate: '2026-06-05',
        returnDate: '2026-06-15',
        duration: '10 Days',
        price: '$2,899',
        image: 'https://images.unsplash.com/photo-1523059623039-a9ed027e7fad?w=800&auto=format',
        description: 'Experience breathtaking glaciers, wildlife, and natural wonders of Alaska.',
        status: 'Open',
        availableSlots: 120
    },
    {
        id: 'cruise-004',
        name: 'Pacific Explorer',
        destination: 'Hawaiian Islands',
        departureDate: '2026-07-20',
        returnDate: '2026-07-28',
        duration: '8 Days',
        price: '$1,799',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&auto=format',
        description: 'Visit multiple Hawaiian islands with volcano tours and tropical paradise experiences.',
        status: 'Open',
        availableSlots: 180
    },
    {
        id: 'cruise-005',
        name: 'Norwegian Fjords',
        destination: 'Norway & Scandinavia',
        departureDate: '2026-08-12',
        returnDate: '2026-08-24',
        duration: '12 Days',
        price: '$3,199',
        image: 'https://images.unsplash.com/photo-1601439678777-b2b3c56fa627?w=800&auto=format',
        description: 'Sail through majestic fjords and visit charming Scandinavian coastal towns.',
        status: 'Open',
        availableSlots: 100
    },
    {
        id: 'cruise-006',
        name: 'South Pacific Dream',
        destination: 'Fiji & French Polynesia',
        departureDate: '2026-09-15',
        returnDate: '2026-09-29',
        duration: '14 Days',
        price: '$3,999',
        image: 'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800&auto=format',
        description: 'Ultimate tropical getaway to the most beautiful islands in the South Pacific.',
        status: 'Open',
        availableSlots: 90
    }
];

// Load cruises on page load
document.addEventListener('DOMContentLoaded', () => {
    loadCruises();
    setupApplicationModal();
});

// Load and display cruises
function loadCruises() {
    const cruisesGrid = document.getElementById('cruisesGrid');
    if (!cruisesGrid) return;

    cruisesGrid.innerHTML = upcomingCruises.map(cruise => `
        <div class="cruise-card" data-cruise-id="${cruise.id}">
            <div style="position: relative;">
                <img src="${cruise.image}" alt="${cruise.name}" class="cruise-card-image">
                <span class="cruise-card-badge">${cruise.status}</span>
            </div>
            <div class="cruise-card-content">
                <div class="cruise-card-header">
                    <h3 class="cruise-card-title">${cruise.name}</h3>
                    <p class="cruise-card-destination">
                        <span>📍</span>
                        <span>${cruise.destination}</span>
                    </p>
                </div>
                
                <div class="cruise-card-details">
                    <div class="cruise-detail-item">
                        <span class="cruise-detail-label">Departure</span>
                        <span class="cruise-detail-value">${formatDate(cruise.departureDate)}</span>
                    </div>
                    <div class="cruise-detail-item">
                        <span class="cruise-detail-label">Duration</span>
                        <span class="cruise-detail-value">${cruise.duration}</span>
                    </div>
                    <div class="cruise-detail-item">
                        <span class="cruise-detail-label">Available</span>
                        <span class="cruise-detail-value">${cruise.availableSlots} slots</span>
                    </div>
                    <div class="cruise-detail-item">
                        <span class="cruise-detail-label">Return</span>
                        <span class="cruise-detail-value">${formatDate(cruise.returnDate)}</span>
                    </div>
                </div>
                
                <p class="cruise-card-description">${cruise.description}</p>
                
                <div class="cruise-card-footer">
                    <div class="cruise-card-price">
                        <span class="cruise-price-label">Starting from</span>
                        <span class="cruise-price-value">${cruise.price}</span>
                    </div>
                    <div class="cruise-card-action">
                        <button class="btn btn-apply" onclick="openApplicationModal('${cruise.id}')">
                            Apply Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// Setup application modal
function setupApplicationModal() {
    const modal = document.getElementById('applicationModal');
    const closeBtn = document.getElementById('closeApplicationModal');
    const cancelBtn = document.getElementById('cancelApplication');
    const overlay = document.getElementById('applicationModalOverlay');
    const form = document.getElementById('cruiseApplicationForm');
    const closeSuccessBtn = document.getElementById('closeSuccessModal');

    if (closeBtn) {
        closeBtn.addEventListener('click', closeApplicationModalFunc);
    }
    if (cancelBtn) {
        cancelBtn.addEventListener('click', closeApplicationModalFunc);
    }
    if (overlay) {
        overlay.addEventListener('click', closeApplicationModalFunc);
    }
    if (closeSuccessBtn) {
        closeSuccessBtn.addEventListener('click', closeApplicationModalFunc);
    }

    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
}

// Open application modal
window.openApplicationModal = function(cruiseId) {
    const cruise = upcomingCruises.find(c => c.id === cruiseId);
    if (!cruise) return;

    const modal = document.getElementById('applicationModal');
    const selectedCruiseName = document.getElementById('selectedCruiseName');
    
    // Set cruise details in hidden fields
    document.getElementById('cruiseId').value = cruise.id;
    document.getElementById('cruiseName').value = cruise.name;
    document.getElementById('cruiseDestination').value = cruise.destination;
    document.getElementById('cruiseDepartureDate').value = cruise.departureDate;
    
    // Update modal title
    if (selectedCruiseName) {
        selectedCruiseName.textContent = `Apply for ${cruise.name} - ${cruise.destination}`;
    }

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
};

// Close application modal
function closeApplicationModalFunc() {
    const modal = document.getElementById('applicationModal');
    const form = document.getElementById('cruiseApplicationForm');
    const successDiv = document.getElementById('applicationSuccess');
    
    modal.classList.remove('active');
    document.body.style.overflow = '';
    
    // Reset form and hide success message
    if (form) form.reset();
    if (successDiv) {
        successDiv.style.display = 'none';
    }
    
    // Show form again
    const formElement = document.getElementById('cruiseApplicationForm');
    if (formElement) {
        formElement.style.display = '';
    }
}

// Handle form submission
async function handleFormSubmit(e) {
    e.preventDefault();

    const submitBtn = e.target.querySelector('button[type="submit"]');
    const btnText = submitBtn.querySelector('span:first-child');
    const btnLoader = submitBtn.querySelector('.btn-loader');

    // Show loader
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline';

    // Get form data
    const formData = {
        cruiseId: document.getElementById('cruiseId').value,
        cruiseName: document.getElementById('cruiseName').value,
        cruiseDestination: document.getElementById('cruiseDestination').value,
        cruiseDepartureDate: document.getElementById('cruiseDepartureDate').value,
        applicantName: document.getElementById('applicantName').value,
        applicantEmail: document.getElementById('applicantEmail').value,
        applicantPhone: document.getElementById('applicantPhone').value,
        applicantAge: document.getElementById('applicantAge').value,
        applicantGender: document.getElementById('applicantGender').value,
        numberOfPassengers: document.getElementById('numberOfPassengers').value,
        applicantAddress: document.getElementById('applicantAddress').value,
        cabinType: document.getElementById('cabinType').value,
        emergencyContact: document.getElementById('emergencyContact').value,
        specialRequests: document.getElementById('specialRequests').value,
        applicationDate: Timestamp.now(),
        status: 'Pending',
        reviewed: false
    };

    try {
        // Save to Firestore
        await addDoc(collection(db, 'cruiseApplications'), formData);

        // Hide form and show success message
        e.target.style.display = 'none';
        document.getElementById('applicationSuccess').style.display = 'block';

    } catch (error) {
        console.error('Error submitting application:', error);
        alert('Failed to submit application. Please try again.');
        
        // Reset button
        submitBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
    }
}

// Export for admin use
export { upcomingCruises };
