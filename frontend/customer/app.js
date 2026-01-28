// API Configuration
const API_BASE_URL = 'http://localhost:5251/api';

// State Management
let currentUser = null;
let services = [];
let categories = [];
let selectedService = null;

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
    checkAuthStatus();
});

// Initialize Application
async function initializeApp() {
    await loadCategories();
    await loadServices();
}

// Check Authentication Status
function checkAuthStatus() {
    const user = localStorage.getItem('dotech_customer');
    if (user) {
        currentUser = JSON.parse(user);
        updateUIForLoggedInUser();
    }
}

// Update UI for Logged In User
function updateUIForLoggedInUser() {
    document.getElementById('loginBtn').style.display = 'none';
    document.getElementById('signupBtn').style.display = 'none';
    document.getElementById('userMenu').style.display = 'block';
    document.getElementById('userName').textContent = currentUser.name.split(' ')[0];
}

// Update UI for Logged Out User
function updateUIForLoggedOutUser() {
    document.getElementById('loginBtn').style.display = 'inline-block';
    document.getElementById('signupBtn').style.display = 'inline-block';
    document.getElementById('userMenu').style.display = 'none';
}

// Load Categories
async function loadCategories() {
    try {
        const response = await fetch(`${API_BASE_URL}/Categories`);
        categories = await response.json();
        renderCategoryFilter();
    } catch (error) {
        console.error('Error loading categories:', error);
        // Fallback categories
        categories = [
            { id: 1, name: 'Cleaning', icon: 'broom' },
            { id: 2, name: 'AC Services', icon: 'snowflake' },
            { id: 3, name: 'Pest Control', icon: 'bug' },
            { id: 4, name: 'Plumbing', icon: 'wrench' }
        ];
        renderCategoryFilter();
    }
}

// Render Category Filter
function renderCategoryFilter() {
    const filterContainer = document.getElementById('categoryFilter');

    categories.forEach(category => {
        const btn = document.createElement('button');
        btn.className = 'category-btn';
        btn.dataset.category = category.id;
        btn.innerHTML = `<i class="fas fa-${category.icon || 'concierge-bell'}"></i> ${category.name}`;
        btn.addEventListener('click', () => filterByCategory(category.id));
        filterContainer.appendChild(btn);
    });
}

// Load Services
async function loadServices() {
    try {
        const response = await fetch(`${API_BASE_URL}/Services`);
        const data = await response.json();
        services = data.filter(s => s.isActive);
        renderServices(services);
    } catch (error) {
        console.error('Error loading services:', error);
        // Fallback demo services
        services = [
            {
                id: 1,
                name: 'Deep Home Cleaning',
                categoryName: 'Cleaning',
                providerName: 'Qatar Clean Services',
                basePrice: 250,
                pricingType: 'Fixed',
                description: 'Complete deep cleaning of your home including all rooms, kitchen, and bathrooms'
            },
            {
                id: 2,
                name: 'AC Maintenance & Repair',
                categoryName: 'AC Services',
                providerName: 'Cool Air Qatar',
                basePrice: 150,
                pricingType: 'Hourly',
                description: 'Professional AC servicing, cleaning, and repair by certified technicians'
            },
            {
                id: 3,
                name: 'Pest Control Treatment',
                categoryName: 'Pest Control',
                providerName: 'Pest Free Qatar',
                basePrice: 200,
                pricingType: 'Fixed',
                description: 'Complete pest elimination service with eco-friendly solutions'
            }
        ];
        renderServices(services);
    }
}

// Render Services
function renderServices(servicesToRender) {
    const grid = document.getElementById('servicesGrid');
    grid.innerHTML = '';

    if (servicesToRender.length === 0) {
        grid.innerHTML = '<div class="no-services"><i class="fas fa-inbox"></i><p>No services found</p></div>';
        return;
    }

    servicesToRender.forEach(service => {
        const card = createServiceCard(service);
        grid.appendChild(card);
    });
}

// Create Service Card
function createServiceCard(service) {
    const card = document.createElement('div');
    card.className = 'service-card';

    card.innerHTML = `
        <div class="service-card__header">
            <span class="service-card__category">${service.categoryName}</span>
            <span class="service-card__price">${service.basePrice} QAR</span>
        </div>
        <h3 class="service-card__title">${service.name}</h3>
        <p class="service-card__description">${service.description || 'Professional service by verified providers'}</p>
        <div class="service-card__footer">
            <div class="service-card__provider">
                <i class="fas fa-user-check"></i>
                <span>${service.providerName}</span>
            </div>
            <button class="btn btn-primary btn-sm book-btn" data-service-id="${service.id}">
                <i class="fas fa-calendar-plus"></i> Book Now
            </button>
        </div>
    `;

    card.querySelector('.book-btn').addEventListener('click', () => openBookingModal(service));
    return card;
}

// Filter by Category
function filterByCategory(categoryId) {
    // Update active button
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.category === categoryId.toString() || (categoryId === 'all' && btn.dataset.category === 'all')) {
            btn.classList.add('active');
        }
    });

    // Filter services
    if (categoryId === 'all') {
        renderServices(services);
    } else {
        const filtered = services.filter(s => s.categoryId === categoryId);
        renderServices(filtered);
    }
}

// Open Booking Modal
function openBookingModal(service) {
    // Check if user is logged in
    if (!currentUser) {
        showNotification('Please login to book services', 'warning');
        openModal('loginModal');
        return;
    }

    selectedService = service;
    const modal = document.getElementById('bookingModal');
    const content = document.getElementById('bookingContent');

    content.innerHTML = `
        <div class="booking-details">
            <div class="booking-service-info">
                <h3>${service.name}</h3>
                <p class="text-muted">${service.categoryName} • ${service.providerName}</p>
                <p class="booking-price">${service.basePrice} QAR <span class="text-muted">/ ${service.pricingType}</span></p>
            </div>

            <form id="bookingForm" class="booking-form">
                <div class="form-group">
                    <label>Service Date</label>
                    <input type="date" id="bookingDate" required min="${getTodayDate()}">
                </div>
                <div class="form-group">
                    <label>Preferred Time</label>
                    <select id="bookingTime" required>
                        <option value="">Select time</option>
                        <option value="08:00">8:00 AM</option>
                        <option value="10:00">10:00 AM</option>
                        <option value="12:00">12:00 PM</option>
                        <option value="14:00">2:00 PM</option>
                        <option value="16:00">4:00 PM</option>
                        <option value="18:00">6:00 PM</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Address</label>
                    <textarea id="bookingAddress" required placeholder="Enter your full address" rows="3"></textarea>
                </div>
                <div class="form-group">
                    <label>Additional Notes (Optional)</label>
                    <textarea id="bookingNotes" placeholder="Any special requirements?" rows="2"></textarea>
                </div>
                <div class="booking-summary">
                    <div class="summary-row">
                        <span>Service Fee:</span>
                        <strong>${service.basePrice} QAR</strong>
                    </div>
                    <div class="summary-row total">
                        <span>Total:</span>
                        <strong>${service.basePrice} QAR</strong>
                    </div>
                </div>
                <button type="submit" class="btn btn-primary btn-block">
                    <i class="fas fa-check-circle"></i> Confirm Booking
                </button>
            </form>
        </div>
    `;

    document.getElementById('bookingForm').addEventListener('submit', handleBookingSubmit);
    openModal('bookingModal');
}

// Handle Booking Submit
async function handleBookingSubmit(e) {
    e.preventDefault();

    const scheduledDateTime = document.getElementById('bookingDate').value + 'T' + document.getElementById('bookingTime').value + ':00';

    const bookingData = {
        customerId: currentUser.id,
        serviceId: selectedService.id,
        scheduledDate: scheduledDateTime,
        address: document.getElementById('bookingAddress').value,
        notes: document.getElementById('bookingNotes').value || '',
        status: 'Pending'
    };

    try {
        // POST to backend API to create booking
        const response = await fetch(`${API_BASE_URL}/Bookings`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(bookingData)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Booking failed');
        }

        const createdBooking = await response.json();

        closeModal('bookingModal');
        showNotification(`Booking confirmed! Reference: BK-${createdBooking.id}. We will contact you shortly.`, 'success');

        // Reset form
        document.getElementById('bookingForm').reset();
    } catch (error) {
        console.error('Booking error:', error);
        showNotification(error.message || 'Failed to create booking. Please try again.', 'error');
    }
}

// Setup Event Listeners
function setupEventListeners() {
    // Navigation
    document.getElementById('nav-toggle').addEventListener('click', toggleMobileMenu);

    // Auth buttons
    document.getElementById('loginBtn').addEventListener('click', () => openModal('loginModal'));
    document.getElementById('signupBtn').addEventListener('click', () => openModal('signupModal'));
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);

    // Modal close buttons
    document.getElementById('loginModalClose').addEventListener('click', () => closeModal('loginModal'));
    document.getElementById('signupModalClose').addEventListener('click', () => closeModal('signupModal'));
    document.getElementById('bookingModalClose').addEventListener('click', () => closeModal('bookingModal'));

    // Modal overlays
    document.querySelectorAll('.modal__overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            if (modal) closeModal(modal.id);
        });
    });

    // Switch between login/signup
    document.getElementById('switchToSignup').addEventListener('click', (e) => {
        e.preventDefault();
        closeModal('loginModal');
        openModal('signupModal');
    });

    document.getElementById('switchToLogin').addEventListener('click', (e) => {
        e.preventDefault();
        closeModal('signupModal');
        openModal('loginModal');
    });

    // Auth forms
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('signupForm').addEventListener('submit', handleSignup);

    // User menu toggle
    document.getElementById('userMenuToggle').addEventListener('click', () => {
        document.getElementById('userMenuDropdown').classList.toggle('active');
    });

    // Hero search
    document.getElementById('heroSearch').addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        if (searchTerm.length > 2) {
            const filtered = services.filter(s =>
                s.name.toLowerCase().includes(searchTerm) ||
                s.categoryName.toLowerCase().includes(searchTerm) ||
                s.description?.toLowerCase().includes(searchTerm)
            );
            renderServices(filtered);
        } else if (searchTerm.length === 0) {
            renderServices(services);
        }
    });
}

// Handle Login
async function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
        // Fetch all customers to find the matching email
        const response = await fetch(`${API_BASE_URL}/Customers`);
        if (!response.ok) throw new Error('Network response was not ok');

        const customers = await response.json();
        const user = customers.find(c => c.email.toLowerCase() === email.toLowerCase());

        if (user) {
            // Found existing user, use their real ID
            const currentUserData = {
                id: user.id,
                name: user.name || user.fullName,
                email: user.email,
                phone: user.phone || user.phoneNumber,
                role: 'Customer',
                address: user.address
            };

            currentUser = currentUserData;
            localStorage.setItem('dotech_customer', JSON.stringify(currentUserData));

            updateUIForLoggedInUser();
            closeModal('loginModal');
            showNotification('Welcome back, ' + currentUserData.name.split(' ')[0] + '!', 'success');
            document.getElementById('loginForm').reset();

            // Reload dashboard if open
            if (typeof loadDashboardData === 'function' && document.getElementById('dashboard').style.display === 'block') {
                loadDashboardData();
            }
        } else {
            // User not found
            showNotification('User not found. Please sign up first.', 'error');
        }
    } catch (error) {
        console.error('Login error:', error);
        showNotification('Login failed. Please check your credentials.', 'error');
    }
}

// Handle Signup
async function handleSignup(e) {
    e.preventDefault();

    const userData = {
        fullName: document.getElementById('signupName').value,
        email: document.getElementById('signupEmail').value,
        phoneNumber: document.getElementById('signupPhone').value,
        password: document.getElementById('signupPassword').value,
        address: '' // Optional, can be added later
    };

    try {
        // POST to backend API to create customer
        const response = await fetch(`${API_BASE_URL}/Customers`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Signup failed');
        }

        const createdCustomer = await response.json();

        // Store user info in localStorage
        const user = {
            id: createdCustomer.id,
            name: createdCustomer.fullName,
            email: createdCustomer.email,
            phone: createdCustomer.phoneNumber,
            role: 'Customer'
        };

        currentUser = user;
        localStorage.setItem('dotech_customer', JSON.stringify(user));

        updateUIForLoggedInUser();
        closeModal('signupModal');
        showNotification('Account created successfully! Welcome to DOTECH.', 'success');

        document.getElementById('signupForm').reset();
    } catch (error) {
        console.error('Signup error:', error);
        showNotification(error.message || 'Signup failed. Please try again.', 'error');
    }
}

// Handle Logout
function handleLogout(e) {
    e.preventDefault();
    currentUser = null;
    localStorage.removeItem('dotech_customer');
    updateUIForLoggedOutUser();
    showNotification('Logged out successfully', 'success');
}

// Modal Functions
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
    document.body.style.overflow = '';
}

// Toggle Mobile Menu
function toggleMobileMenu() {
    document.getElementById('nav-menu').classList.toggle('active');
    document.getElementById('nav-toggle').classList.toggle('active');
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;

    const icon = type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle';
    notification.innerHTML = `
        <i class="fas fa-${icon}"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(notification);

    setTimeout(() => notification.classList.add('active'), 100);
    setTimeout(() => {
        notification.classList.remove('active');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Utility Functions
function getTodayDate() {
    return new Date().toISOString().split('T')[0];
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});
