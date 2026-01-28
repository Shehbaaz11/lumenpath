// ========================================
// DOTECH Customer Dashboard
// ========================================

// Dashboard State
let userBookings = [];
let userNotifications = [];
let userAddresses = [];

// Dashboard Navigation
function setupDashboardNavigation() {
    // Handle navigation clicks in user menu
    const myBookingsLink = document.querySelector('a[href="#my-bookings"]');
    const profileLink = document.querySelector('a[href="#profile"]');

    if (myBookingsLink) {
        myBookingsLink.addEventListener('click', (e) => {
            e.preventDefault();
            showDashboard('bookings');
        });
    }

    if (profileLink) {
        profileLink.addEventListener('click', (e) => {
            e.preventDefault();
            showDashboard('profile');
        });
    }

    // Dashboard sidebar navigation
    const navItems = document.querySelectorAll('.dashboard__nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const section = item.dataset.section;
            switchDashboardSection(section);
        });
    });

    // Back to home button
    const backToHomeBtn = document.getElementById('backToHomeBtn');
    if (backToHomeBtn) {
        backToHomeBtn.addEventListener('click', () => {
            hideDashboard();
        });
    }

    // Quick action buttons
    const viewBookingsBtn = document.getElementById('viewBookingsBtn');
    if (viewBookingsBtn) {
        viewBookingsBtn.addEventListener('click', () => {
            switchDashboardSection('bookings');
        });
    }

    const editProfileBtn = document.getElementById('editProfileBtn');
    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', () => {
            switchDashboardSection('profile');
        });
    }

    // Booking filters
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterBookings(btn.dataset.status);
        });
    });

    // Profile form
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', handleProfileUpdate);
    }

    // Mark all notifications as read
    const markAllReadBtn = document.getElementById('markAllReadBtn');
    if (markAllReadBtn) {
        markAllReadBtn.addEventListener('click', markAllNotificationsRead);
    }
}

// Show Dashboard
function showDashboard(section = 'overview') {
    // Hide main sections
    document.getElementById('home')?.classList.add('hidden');
    document.getElementById('services')?.classList.add('hidden');
    document.getElementById('how-it-works')?.classList.add('hidden');
    document.getElementById('contact')?.classList.add('hidden');

    // Show dashboard
    const dashboard = document.getElementById('dashboard');
    if (dashboard) {
        dashboard.style.display = 'block';
        switchDashboardSection(section);
        loadDashboardData();
    }
}

// Hide Dashboard
function hideDashboard() {
    // Show main sections
    document.getElementById('home')?.classList.remove('hidden');
    document.getElementById('services')?.classList.remove('hidden');
    document.getElementById('how-it-works')?.classList.remove('hidden');
    document.getElementById('contact')?.classList.remove('hidden');

    // Hide dashboard
    const dashboard = document.getElementById('dashboard');
    if (dashboard) {
        dashboard.style.display = 'none';
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Switch Dashboard Section
function switchDashboardSection(section) {
    // Update navigation
    document.querySelectorAll('.dashboard__nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.section === section) {
            item.classList.add('active');
        }
    });

    // Update content sections
    document.querySelectorAll('.dashboard__section').forEach(sec => {
        sec.classList.remove('active');
    });

    const targetSection = document.getElementById(`section-${section}`);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Load section-specific data
    switch (section) {
        case 'overview':
            loadOverviewData();
            break;
        case 'bookings':
            loadAllBookings();
            break;
        case 'profile':
            loadProfileData();
            break;
        case 'notifications':
            loadNotifications();
            break;
        case 'addresses':
            loadAddresses();
            break;
    }
}

// Load Dashboard Data
async function loadDashboardData() {
    if (!currentUser) return;

    // Set user name
    const dashboardUserName = document.getElementById('dashboardUserName');
    if (dashboardUserName) {
        dashboardUserName.textContent = currentUser.name.split(' ')[0];
    }

    // Load all data
    await Promise.all([
        loadUserBookings(),
        loadNotifications(),
        loadAddresses()
    ]);

    // Update overview stats
    updateOverviewStats();
}

// Load User Bookings
async function loadUserBookings() {
    if (!currentUser) return;

    try {
        const response = await fetch(`${API_BASE_URL}/Bookings`);
        if (!response.ok) throw new Error('Failed to load bookings');

        const allBookings = await response.json();
        // Filter bookings for current user
        userBookings = allBookings.filter(b => b.customerId === currentUser.id);

        // Update counts
        document.getElementById('bookingsCount').textContent = userBookings.length;

        return userBookings;
    } catch (error) {
        console.error('Error loading bookings:', error);
        userBookings = [];
        return [];
    }
}

// Load Overview Data
async function loadOverviewData() {
    await loadUserBookings();
    updateOverviewStats();
    displayRecentBookings();
}

// Update Overview Stats
function updateOverviewStats() {
    const total = userBookings.length;
    const completed = userBookings.filter(b => b.status === 'Completed').length;
    const pending = userBookings.filter(b => b.status === 'Requested' || b.status === 'Confirmed').length;
    const totalSpent = userBookings.reduce((sum, b) => sum + (b.finalPrice || 0), 0);

    document.getElementById('totalBookings').textContent = total;
    document.getElementById('completedBookings').textContent = completed;
    document.getElementById('pendingBookings').textContent = pending;
    document.getElementById('totalSpent').textContent = `${totalSpent.toFixed(2)} QAR`;
}

// Display Recent Bookings
function displayRecentBookings() {
    const container = document.getElementById('recentBookingsList');
    if (!container) return;

    if (userBookings.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-calendar-times"></i>
                <p>No bookings yet</p>
                <button class="btn btn-primary btn-sm" onclick="window.location.hash='services'">
                    Book Your First Service
                </button>
            </div>
        `;
        return;
    }

    // Show last 3 bookings
    const recentBookings = userBookings.slice(0, 3);

    container.innerHTML = recentBookings.map(booking => `
        <div class="booking-card booking-card--compact">
            <div class="booking-card__header">
                <h5>${booking.serviceName || 'Service'}</h5>
                <span class="badge badge-${getStatusBadgeClass(booking.status)}">${booking.status}</span>
            </div>
            <div class="booking-card__body">
                <div class="booking-info">
                    <i class="fas fa-calendar"></i>
                    <span>${formatDate(booking.scheduledDate)}</span>
                </div>
                <div class="booking-info">
                    <i class="fas fa-user"></i>
                    <span>${booking.serviceProvider || 'Provider'}</span>
                </div>
                <div class="booking-info">
                    <i class="fas fa-money-bill-wave"></i>
                    <span>${booking.finalPrice} QAR</span>
                </div>
            </div>
            <div class="booking-card__footer">
                <small>Ref: ${booking.bookingReference}</small>
            </div>
        </div>
    `).join('');
}

// Load All Bookings
async function loadAllBookings() {
    await loadUserBookings();
    displayAllBookings();
}

// Display All Bookings
function displayAllBookings(filteredBookings = null) {
    const container = document.getElementById('allBookingsList');
    if (!container) return;

    const bookingsToDisplay = filteredBookings || userBookings;

    if (bookingsToDisplay.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-calendar-times"></i>
                <p>No bookings found</p>
                <button class="btn btn-primary" onclick="window.location.hash='services'">
                    Browse Services
                </button>
            </div>
        `;
        return;
    }

    container.innerHTML = bookingsToDisplay.map(booking => `
        <div class="booking-card">
            <div class="booking-card__header">
                <div>
                    <h5>${booking.serviceName || 'Service'}</h5>
                    <p class="text-muted">Ref: ${booking.bookingReference}</p>
                </div>
                <span class="badge badge-${getStatusBadgeClass(booking.status)}">${booking.status}</span>
            </div>
            <div class="booking-card__body">
                <div class="booking-details-grid">
                    <div class="booking-detail">
                        <i class="fas fa-calendar"></i>
                        <div>
                            <small>Scheduled Date</small>
                            <p>${formatDate(booking.scheduledDate)}</p>
                        </div>
                    </div>
                    <div class="booking-detail">
                        <i class="fas fa-user"></i>
                        <div>
                            <small>Provider</small>
                            <p>${booking.serviceProvider || 'Assigned Provider'}</p>
                        </div>
                    </div>
                    <div class="booking-detail">
                        <i class="fas fa-money-bill-wave"></i>
                        <div>
                            <small>Amount</small>
                            <p>${booking.finalPrice} QAR</p>
                        </div>
                    </div>
                    <div class="booking-detail">
                        <i class="fas fa-clock"></i>
                        <div>
                            <small>Booked On</small>
                            <p>${formatDate(booking.createdAt)}</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="booking-card__footer">
                ${getBookingActions(booking)}
            </div>
        </div>
    `).join('');
}

// Filter Bookings
function filterBookings(status) {
    if (status === 'all') {
        displayAllBookings();
    } else {
        const filtered = userBookings.filter(b => b.status === status);
        displayAllBookings(filtered);
    }
}

// Get Booking Actions
function getBookingActions(booking) {
    const actions = [];

    if (booking.status === 'Requested' || booking.status === 'Confirmed') {
        actions.push(`<button class="btn btn-sm btn-outline-danger" onclick="cancelBooking('${booking.id}')">
            <i class="fas fa-times"></i> Cancel
        </button>`);
    }

    if (booking.status === 'Completed') {
        actions.push(`<button class="btn btn-sm btn-primary" onclick="rateService('${booking.id}')">
            <i class="fas fa-star"></i> Rate Service
        </button>`);
    }

    actions.push(`<button class="btn btn-sm btn-outline" onclick="viewBookingDetails('${booking.id}')">
        <i class="fas fa-eye"></i> View Details
    </button>`);

    return actions.join('');
}

// Load Profile Data
function loadProfileData() {
    if (!currentUser) return;

    document.getElementById('profileName').textContent = currentUser.name;
    document.getElementById('profileEmail').textContent = currentUser.email;
    document.getElementById('profileFullName').value = currentUser.name;
    document.getElementById('profileEmailInput').value = currentUser.email;
    document.getElementById('profilePhone').value = currentUser.phone || '';
    document.getElementById('profileAddress').value = currentUser.address || '';
}

// Handle Profile Update
async function handleProfileUpdate(e) {
    e.preventDefault();

    const updatedData = {
        fullName: document.getElementById('profileFullName').value,
        email: document.getElementById('profileEmailInput').value,
        phoneNumber: document.getElementById('profilePhone').value,
        address: document.getElementById('profileAddress').value
    };

    try {
        const response = await fetch(`${API_BASE_URL}/Customers/${currentUser.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        });

        if (!response.ok) throw new Error('Failed to update profile');

        // Update local user data
        currentUser.name = updatedData.fullName;
        currentUser.email = updatedData.email;
        currentUser.phone = updatedData.phoneNumber;
        currentUser.address = updatedData.address;

        localStorage.setItem('dotech_customer', JSON.stringify(currentUser));

        showNotification('Profile updated successfully!', 'success');
        updateUIForLoggedInUser();
    } catch (error) {
        console.error('Error updating profile:', error);
        showNotification('Failed to update profile. Please try again.', 'error');
    }
}

// Load Notifications
async function loadNotifications() {
    // Mock notifications for now (can be replaced with real API)
    userNotifications = [
        {
            id: 1,
            title: 'Booking Confirmed',
            message: 'Your booking for Deep Home Cleaning has been confirmed',
            type: 'success',
            read: false,
            createdAt: new Date().toISOString()
        },
        {
            id: 2,
            title: 'Service Completed',
            message: 'Your AC Maintenance service has been completed. Please rate your experience.',
            type: 'info',
            read: false,
            createdAt: new Date(Date.now() - 86400000).toISOString()
        },
        {
            id: 3,
            title: 'Special Offer',
            message: 'Get 20% off on your next booking! Use code: DOTECH20',
            type: 'promo',
            read: true,
            createdAt: new Date(Date.now() - 172800000).toISOString()
        }
    ];

    const unreadCount = userNotifications.filter(n => !n.read).length;
    const notifCountBadge = document.getElementById('notificationsCount');
    if (notifCountBadge) {
        notifCountBadge.textContent = unreadCount;
        notifCountBadge.style.display = unreadCount > 0 ? 'inline-block' : 'none';
    }

    displayNotifications();
}

// Display Notifications
function displayNotifications() {
    const container = document.getElementById('notificationsList');
    if (!container) return;

    if (userNotifications.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-bell-slash"></i>
                <p>No notifications</p>
            </div>
        `;
        return;
    }

    container.innerHTML = userNotifications.map(notif => `
        <div class="notification-card ${notif.read ? 'read' : 'unread'}">
            <div class="notification-icon notification-icon--${notif.type}">
                <i class="fas fa-${getNotificationIcon(notif.type)}"></i>
            </div>
            <div class="notification-content">
                <h5>${notif.title}</h5>
                <p>${notif.message}</p>
                <small>${formatDate(notif.createdAt)}</small>
            </div>
            ${!notif.read ? `<button class="btn-icon" onclick="markNotificationRead(${notif.id})">
                <i class="fas fa-check"></i>
            </button>` : ''}
        </div>
    `).join('');
}

// Get Notification Icon
function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        info: 'info-circle',
        warning: 'exclamation-triangle',
        error: 'times-circle',
        promo: 'gift'
    };
    return icons[type] || 'bell';
}

// Mark Notification as Read
function markNotificationRead(id) {
    const notif = userNotifications.find(n => n.id === id);
    if (notif) {
        notif.read = true;
        displayNotifications();
        loadNotifications(); // Update count
    }
}

// Mark All Notifications as Read
function markAllNotificationsRead() {
    userNotifications.forEach(n => n.read = true);
    displayNotifications();
    loadNotifications(); // Update count
    showNotification('All notifications marked as read', 'success');
}

// Load Addresses
async function loadAddresses() {
    // Mock addresses for now (can be replaced with real API)
    userAddresses = [
        {
            id: 1,
            label: 'Home',
            address: 'Villa 123, West Bay, Doha, Qatar',
            isDefault: true
        },
        {
            id: 2,
            label: 'Office',
            address: 'Tower 5, Floor 12, Lusail, Qatar',
            isDefault: false
        }
    ];

    displayAddresses();
}

// Display Addresses
function displayAddresses() {
    const container = document.getElementById('addressesList');
    if (!container) return;

    if (userAddresses.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-map-marker-alt"></i>
                <p>No saved addresses</p>
                <button class="btn btn-primary" onclick="addNewAddress()">
                    <i class="fas fa-plus"></i> Add Address
                </button>
            </div>
        `;
        return;
    }

    container.innerHTML = userAddresses.map(addr => `
        <div class="address-card">
            <div class="address-card__header">
                <h5>
                    ${addr.label}
                    ${addr.isDefault ? '<span class="badge badge-primary">Default</span>' : ''}
                </h5>
                <div class="address-actions">
                    <button class="btn-icon" onclick="editAddress(${addr.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-icon" onclick="deleteAddress(${addr.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <div class="address-card__body">
                <i class="fas fa-map-marker-alt"></i>
                <p>${addr.address}</p>
            </div>
            ${!addr.isDefault ? `
                <div class="address-card__footer">
                    <button class="btn btn-sm btn-outline" onclick="setDefaultAddress(${addr.id})">
                        Set as Default
                    </button>
                </div>
            ` : ''}
        </div>
    `).join('');
}

// Helper Functions
function getStatusBadgeClass(status) {
    const classes = {
        'Requested': 'warning',
        'Confirmed': 'info',
        'InProgress': 'primary',
        'Completed': 'success',
        'Cancelled': 'danger'
    };
    return classes[status] || 'secondary';
}

function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Placeholder functions for actions
function cancelBooking(id) {
    if (confirm('Are you sure you want to cancel this booking?')) {
        showNotification('Booking cancelled successfully', 'success');
        loadAllBookings();
    }
}

function rateService(id) {
    showNotification('Rating feature coming soon!', 'info');
}

function viewBookingDetails(id) {
    showNotification('Viewing booking details...', 'info');
}

function addNewAddress() {
    showNotification('Add address feature coming soon!', 'info');
}

function editAddress(id) {
    showNotification('Edit address feature coming soon!', 'info');
}

function deleteAddress(id) {
    if (confirm('Are you sure you want to delete this address?')) {
        showNotification('Address deleted successfully', 'success');
        loadAddresses();
    }
}

function setDefaultAddress(id) {
    userAddresses.forEach(addr => addr.isDefault = addr.id === id);
    displayAddresses();
    showNotification('Default address updated', 'success');
}

// Initialize dashboard when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    setupDashboardNavigation();
});
