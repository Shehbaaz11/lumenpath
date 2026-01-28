/* ===================================
   DOTECH Admin - Core JavaScript
   =================================== */

// ===== MOCK DATA =====
let mockCustomers = [
    { id: 1, name: 'Ahmed Al-Mansoori', email: 'ahmed.mansoori@email.com', phone: '+974 5555 1234', address: 'West Bay, Doha', status: 'Active' },
    { id: 2, name: 'Fatima Hassan', email: 'fatima.hassan@email.com', phone: '+974 5555 2345', address: 'Al Sadd, Doha', status: 'Active' },
    { id: 3, name: 'Mohammed Al-Thani', email: 'mohammed.thani@email.com', phone: '+974 5555 3456', address: 'Lusail, Qatar', status: 'Active' },
    { id: 4, name: 'Aisha Abdullah', email: 'aisha.abdullah@email.com', phone: '+974 5555 4567', address: 'The Pearl, Doha', status: 'Inactive' },
    { id: 5, name: 'Khalid Ibrahim', email: 'khalid.ibrahim@email.com', phone: '+974 5555 5678', address: 'Al Wakrah, Qatar', status: 'Active' },
    { id: 6, name: 'Mariam Al-Kuwari', email: 'mariam.kuwari@email.com', phone: '+974 5555 6789', address: 'Al Khor, Qatar', status: 'Active' },
    { id: 7, name: 'Omar Rashid', email: 'omar.rashid@email.com', phone: '+974 5555 7890', address: 'Mesaieed, Qatar', status: 'Active' },
    { id: 8, name: 'Noor Al-Attiyah', email: 'noor.attiyah@email.com', phone: '+974 5555 8901', address: 'Al Rayyan, Qatar', status: 'Inactive' },
];

let mockSuppliers = [
    { id: 1, company: 'Qatar Clean Services', contact: 'Ali Hassan', email: 'info@qatarclean.qa', phone: '+974 4444 1111', services: 'Cleaning', address: 'Industrial Area, Doha', status: 'Active' },
    { id: 2, company: 'Doha Pest Control', contact: 'Saeed Ahmed', email: 'contact@dohapest.qa', phone: '+974 4444 2222', services: 'Pest Control', address: 'Al Sadd, Doha', status: 'Active' },
    { id: 3, company: 'Cool Air Qatar', contact: 'Youssef Ibrahim', email: 'info@coolairqatar.qa', phone: '+974 4444 3333', services: 'AC Services', address: 'West Bay, Doha', status: 'Active' },
    { id: 4, company: 'Fresh Laundry Co', contact: 'Layla Mohammed', email: 'hello@freshlaundry.qa', phone: '+974 4444 4444', services: 'Laundry', address: 'The Pearl, Doha', status: 'Active' },
    { id: 5, company: 'Qatar Plumbing Pro', contact: 'Hassan Ali', email: 'service@qatarplumbing.qa', phone: '+974 4444 5555', services: 'Plumbing', address: 'Al Wakrah, Qatar', status: 'Inactive' },
    { id: 6, company: 'Spark Electrical', contact: 'Nasser Khalid', email: 'info@sparkelectrical.qa', phone: '+974 4444 6666', services: 'Electrical', address: 'Lusail, Qatar', status: 'Active' },
];

let mockUsers = [
    { id: 1, name: 'Super Admin', email: 'admin@dotech.qa', role: 'Super Admin', status: 'Active' },
    { id: 2, name: 'Fatima Hassan', email: 'fatima.h@dotech.qa', role: 'Admin', status: 'Active' },
    { id: 3, name: 'Mohammed Al-Thani', email: 'mohammed.t@dotech.qa', role: 'Manager', status: 'Active' },
    { id: 4, name: 'Aisha Abdullah', email: 'aisha.a@dotech.qa', role: 'Support', status: 'Active' },
    { id: 5, name: 'Khalid Ibrahim', email: 'khalid.i@dotech.qa', role: 'Support', status: 'Inactive' },
];

// ===== DASHBOARD STATS =====
function getDashboardStats() {
    return {
        customers: mockCustomers.length,
        suppliers: mockSuppliers.length,
        users: mockUsers.length,
        services: 24
    };
}

// ===== UTILITY FUNCTIONS =====
function getStatusBadgeClass(status) {
    return status === 'Active' ? 'badge-success' : 'badge-danger';
}

function getRoleBadgeClass(role) {
    const roleMap = {
        'Super Admin': 'badge-danger',
        'Admin': 'badge-warning',
        'Manager': 'badge-info',
        'Support': 'badge-success'
    };
    return roleMap[role] || 'badge-info';
}

// ===== LOCAL STORAGE =====
function saveToLocalStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function getFromLocalStorage(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
}

// Initialize data from localStorage or use mock data
function initializeData() {
    if (!getFromLocalStorage('dotech_customers')) {
        saveToLocalStorage('dotech_customers', mockCustomers);
    }
    if (!getFromLocalStorage('dotech_suppliers')) {
        saveToLocalStorage('dotech_suppliers', mockSuppliers);
    }
    if (!getFromLocalStorage('dotech_users')) {
        saveToLocalStorage('dotech_users', mockUsers);
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function () {
    initializeData();
});

console.log('DOTECH Admin Dashboard Loaded! 🚀');
