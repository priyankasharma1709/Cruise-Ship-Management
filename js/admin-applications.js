// Admin Cruise Applications Management
import { db, auth } from './firebase-config.js';
import { collection, getDocs, doc, updateDoc, query, orderBy, onSnapshot } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
import { onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js';

let allApplications = [];
let filteredApplications = [];

// Check authentication
onAuthStateChanged(auth, (user) => {
    if (!user) {
        window.location.href = 'login.html';
        return;
    }
    loadApplications();
});

// Load all applications
async function loadApplications() {
    try {
        const applicationsRef = collection(db, 'cruiseApplications');
        const q = query(applicationsRef, orderBy('applicationDate', 'desc'));
        
        onSnapshot(q, (snapshot) => {
            allApplications = [];
            snapshot.forEach((doc) => {
                allApplications.push({
                    id: doc.id,
                    ...doc.data()
                });
            });
            
            filteredApplications = [...allApplications];
            updateStatistics();
            displayApplications();
            populateCruiseFilter();
        });
    } catch (error) {
        console.error('Error loading applications:', error);
        displayError();
    }
}

// Update statistics
function updateStatistics() {
    const total = allApplications.length;
    const pending = allApplications.filter(app => app.status === 'Pending').length;
    const approved = allApplications.filter(app => app.status === 'Approved').length;
    const rejected = allApplications.filter(app => app.status === 'Rejected').length;

    document.getElementById('totalApplications').textContent = total;
    document.getElementById('pendingApplications').textContent = pending;
    document.getElementById('approvedApplications').textContent = approved;
    document.getElementById('rejectedApplications').textContent = rejected;
}

// Display applications in table
function displayApplications() {
    const tbody = document.getElementById('applicationsTableBody');
    
    if (filteredApplications.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" class="empty-state">
                    <div class="empty-state-icon">📋</div>
                    <p>No applications found</p>
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = filteredApplications.map(app => `
        <tr>
            <td><strong>#${app.id.substring(0, 8).toUpperCase()}</strong></td>
            <td>${app.applicantName}</td>
            <td>${app.applicantEmail}</td>
            <td>${app.cruiseName}</td>
            <td>${app.numberOfPassengers}</td>
            <td>${formatDate(app.applicationDate)}</td>
            <td>
                <span class="status-badge status-${app.status.toLowerCase()}">
                    ${app.status}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="btn-view" onclick="viewApplication('${app.id}')">View</button>
                    ${app.status === 'Pending' ? `
                        <button class="btn-approve" onclick="updateStatus('${app.id}', 'Approved')">Approve</button>
                        <button class="btn-reject" onclick="updateStatus('${app.id}', 'Rejected')">Reject</button>
                    ` : ''}
                </div>
            </td>
        </tr>
    `).join('');
}

// Format timestamp for display
function formatDate(timestamp) {
    if (!timestamp) return 'N/A';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// View application details
window.viewApplication = function(applicationId) {
    const app = allApplications.find(a => a.id === applicationId);
    if (!app) return;

    const detailContent = document.getElementById('detailContent');
    detailContent.innerHTML = `
        <div class="detail-grid">
            <div class="detail-item">
                <span class="detail-label">Application ID</span>
                <span class="detail-value">#${app.id.substring(0, 8).toUpperCase()}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Status</span>
                <span class="detail-value">
                    <span class="status-badge status-${app.status.toLowerCase()}">${app.status}</span>
                </span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Cruise Name</span>
                <span class="detail-value">${app.cruiseName}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Destination</span>
                <span class="detail-value">${app.cruiseDestination}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Departure Date</span>
                <span class="detail-value">${formatSimpleDate(app.cruiseDepartureDate)}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Application Date</span>
                <span class="detail-value">${formatDate(app.applicationDate)}</span>
            </div>
        </div>

        <h3 style="margin: 2rem 0 1rem; color: var(--dark-bg);">Applicant Information</h3>
        <div class="detail-grid">
            <div class="detail-item">
                <span class="detail-label">Full Name</span>
                <span class="detail-value">${app.applicantName}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Email</span>
                <span class="detail-value">${app.applicantEmail}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Phone</span>
                <span class="detail-value">${app.applicantPhone}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Age</span>
                <span class="detail-value">${app.applicantAge} years</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Gender</span>
                <span class="detail-value">${app.applicantGender}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Number of Passengers</span>
                <span class="detail-value">${app.numberOfPassengers}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Cabin Type</span>
                <span class="detail-value">${app.cabinType}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Emergency Contact</span>
                <span class="detail-value">${app.emergencyContact}</span>
            </div>
        </div>

        <h3 style="margin: 2rem 0 1rem; color: var(--dark-bg);">Additional Information</h3>
        <div class="detail-grid">
            <div class="detail-item" style="grid-column: 1 / -1;">
                <span class="detail-label">Address</span>
                <span class="detail-value">${app.applicantAddress}</span>
            </div>
            ${app.specialRequests ? `
                <div class="detail-item" style="grid-column: 1 / -1;">
                    <span class="detail-label">Special Requests</span>
                    <span class="detail-value">${app.specialRequests}</span>
                </div>
            ` : ''}
        </div>

        ${app.status === 'Pending' ? `
            <div style="margin-top: 2rem; display: flex; gap: 1rem; justify-content: flex-end;">
                <button class="btn-approve" onclick="updateStatus('${app.id}', 'Approved'); closeDetailModal();">
                    Approve Application
                </button>
                <button class="btn-reject" onclick="updateStatus('${app.id}', 'Rejected'); closeDetailModal();">
                    Reject Application
                </button>
            </div>
        ` : ''}
    `;

    document.getElementById('detailModal').classList.add('active');
};

// Close detail modal
window.closeDetailModal = function() {
    document.getElementById('detailModal').classList.remove('active');
};

// Format simple date
function formatSimpleDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

// Update application status
window.updateStatus = async function(applicationId, newStatus) {
    if (!confirm(`Are you sure you want to ${newStatus.toLowerCase()} this application?`)) {
        return;
    }

    try {
        const applicationRef = doc(db, 'cruiseApplications', applicationId);
        await updateDoc(applicationRef, {
            status: newStatus,
            reviewed: true,
            reviewedAt: new Date()
        });
        
        alert(`Application ${newStatus.toLowerCase()} successfully!`);
    } catch (error) {
        console.error('Error updating status:', error);
        alert('Failed to update application status. Please try again.');
    }
};

// Populate cruise filter
function populateCruiseFilter() {
    const cruiseFilter = document.getElementById('cruiseFilter');
    const uniqueCruises = [...new Set(allApplications.map(app => app.cruiseName))];
    
    cruiseFilter.innerHTML = '<option value="">All Cruises</option>' +
        uniqueCruises.map(cruise => `<option value="${cruise}">${cruise}</option>`).join('');
}

// Apply filters
function applyFilters() {
    const statusFilter = document.getElementById('statusFilter').value;
    const cruiseFilter = document.getElementById('cruiseFilter').value;
    const searchQuery = document.getElementById('searchInput').value.toLowerCase();

    filteredApplications = allApplications.filter(app => {
        const matchesStatus = !statusFilter || app.status === statusFilter;
        const matchesCruise = !cruiseFilter || app.cruiseName === cruiseFilter;
        const matchesSearch = !searchQuery || 
            app.applicantName.toLowerCase().includes(searchQuery) ||
            app.applicantEmail.toLowerCase().includes(searchQuery);

        return matchesStatus && matchesCruise && matchesSearch;
    });

    displayApplications();
}

// Setup filter listeners
document.getElementById('statusFilter')?.addEventListener('change', applyFilters);
document.getElementById('cruiseFilter')?.addEventListener('change', applyFilters);
document.getElementById('searchInput')?.addEventListener('input', applyFilters);

// Logout
document.getElementById('logoutBtn')?.addEventListener('click', async (e) => {
    e.preventDefault();
    if (confirm('Are you sure you want to logout?')) {
        try {
            await auth.signOut();
            window.location.href = 'login.html';
        } catch (error) {
            console.error('Logout error:', error);
        }
    }
});

// Display error
function displayError() {
    const tbody = document.getElementById('applicationsTableBody');
    tbody.innerHTML = `
        <tr>
            <td colspan="8" class="empty-state">
                <div class="empty-state-icon">❌</div>
                <p>Error loading applications. Please refresh the page.</p>
            </td>
        </tr>
    `;
}
