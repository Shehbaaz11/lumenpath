/* ===================================
   DOTECH Admin - Customers Management
   =================================== */

let customers = [];
let currentPage = 1;
let itemsPerPage = 10;
let filteredCustomers = [];
let deleteCustomerId = null;

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function () {
    loadCustomers();
    renderCustomersTable();
});

// ===== LOAD CUSTOMERS =====
function loadCustomers() {
    const stored = getFromLocalStorage('dotech_customers');
    customers = stored || [];
    filteredCustomers = [...customers];
}

// ===== RENDER TABLE =====
function renderCustomersTable() {
    const tbody = document.getElementById('customers-table-body');
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageCustomers = filteredCustomers.slice(start, end);

    tbody.innerHTML = '';

    pageCustomers.forEach(customer => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${customer.id}</td>
            <td>${customer.name}</td>
            <td>${customer.email}</td>
            <td>${customer.phone}</td>
            <td><span class="badge ${getStatusBadgeClass(customer.status)}">${customer.status}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn view" onclick="viewCustomer(${customer.id})" title="View">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn edit" onclick="editCustomer(${customer.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteCustomer(${customer.id})" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });

    updatePagination();
}

// ===== PAGINATION =====
function updatePagination() {
    const total = filteredCustomers.length;
    const start = (currentPage - 1) * itemsPerPage + 1;
    const end = Math.min(currentPage * itemsPerPage, total);

    document.getElementById('showing-start').textContent = total > 0 ? start : 0;
    document.getElementById('showing-end').textContent = end;
    document.getElementById('total-records').textContent = total;

    document.getElementById('prev-btn').disabled = currentPage === 1;
    document.getElementById('next-btn').disabled = end >= total;
}

function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        renderCustomersTable();
    }
}

function nextPage() {
    const maxPage = Math.ceil(filteredCustomers.length / itemsPerPage);
    if (currentPage < maxPage) {
        currentPage++;
        renderCustomersTable();
    }
}

function goToPage(page) {
    currentPage = page;
    renderCustomersTable();
}

// ===== SEARCH =====
function searchCustomers() {
    const searchTerm = document.getElementById('search-customers').value.toLowerCase();
    filteredCustomers = customers.filter(customer =>
        customer.name.toLowerCase().includes(searchTerm) ||
        customer.email.toLowerCase().includes(searchTerm) ||
        customer.phone.toLowerCase().includes(searchTerm)
    );
    currentPage = 1;
    renderCustomersTable();
}

// ===== SORT TABLE =====
let sortDirection = 1;
function sortTable(columnIndex) {
    const columns = ['id', 'name', 'email', 'phone', 'status'];
    const column = columns[columnIndex];

    filteredCustomers.sort((a, b) => {
        if (a[column] < b[column]) return -1 * sortDirection;
        if (a[column] > b[column]) return 1 * sortDirection;
        return 0;
    });

    sortDirection *= -1;
    renderCustomersTable();
}

// ===== MODAL FUNCTIONS =====
function openAddCustomerModal() {
    document.getElementById('modal-title').textContent = 'Add Customer';
    document.getElementById('customer-form').reset();
    document.getElementById('customer-id').value = '';
    document.getElementById('customer-modal').classList.add('active');
}

function closeCustomerModal() {
    document.getElementById('customer-modal').classList.remove('active');
}

// ===== VIEW CUSTOMER =====
function viewCustomer(id) {
    const customer = customers.find(c => c.id === id);
    if (customer) {
        alert(`Customer Details:\n\nName: ${customer.name}\nEmail: ${customer.email}\nPhone: ${customer.phone}\nAddress: ${customer.address}\nStatus: ${customer.status}`);
    }
}

// ===== EDIT CUSTOMER =====
function editCustomer(id) {
    const customer = customers.find(c => c.id === id);
    if (customer) {
        document.getElementById('modal-title').textContent = 'Edit Customer';
        document.getElementById('customer-id').value = customer.id;
        document.getElementById('customer-name').value = customer.name;
        document.getElementById('customer-email').value = customer.email;
        document.getElementById('customer-phone').value = customer.phone;
        document.getElementById('customer-address').value = customer.address || '';
        document.getElementById('customer-status').value = customer.status;
        document.getElementById('customer-modal').classList.add('active');
    }
}

// ===== SAVE CUSTOMER =====
function saveCustomer() {
    const id = document.getElementById('customer-id').value;
    const name = document.getElementById('customer-name').value.trim();
    const email = document.getElementById('customer-email').value.trim();
    const phone = document.getElementById('customer-phone').value.trim();
    const address = document.getElementById('customer-address').value.trim();
    const status = document.getElementById('customer-status').value;

    // Validation
    if (!name || !email || !phone) {
        alert('Please fill in all required fields');
        return;
    }

    if (id) {
        // Update existing
        const index = customers.findIndex(c => c.id === parseInt(id));
        if (index !== -1) {
            customers[index] = { ...customers[index], name, email, phone, address, status };
        }
    } else {
        // Add new
        const newId = customers.length > 0 ? Math.max(...customers.map(c => c.id)) + 1 : 1;
        customers.push({ id: newId, name, email, phone, address, status });
    }

    saveToLocalStorage('dotech_customers', customers);
    loadCustomers();
    renderCustomersTable();
    closeCustomerModal();
}

// ===== DELETE CUSTOMER =====
function deleteCustomer(id) {
    deleteCustomerId = id;
    document.getElementById('delete-modal').classList.add('active');
}

function confirmDelete() {
    if (deleteCustomerId) {
        customers = customers.filter(c => c.id !== deleteCustomerId);
        saveToLocalStorage('dotech_customers', customers);
        loadCustomers();
        renderCustomersTable();
        closeDeleteModal();
        deleteCustomerId = null;
    }
}

function closeDeleteModal() {
    document.getElementById('delete-modal').classList.remove('active');
    deleteCustomerId = null;
}
