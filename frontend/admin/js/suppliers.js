/* ===================================
   DOTECH Admin - Suppliers Management
   =================================== */

let suppliers = [];
let currentSupplierPage = 1;
let suppliersPerPage = 10;
let filteredSuppliers = [];
let deleteSupplierId = null;

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function () {
    loadSuppliers();
    renderSuppliersTable();
});

// ===== LOAD SUPPLIERS =====
function loadSuppliers() {
    const stored = getFromLocalStorage('dotech_suppliers');
    suppliers = stored || [];
    filteredSuppliers = [...suppliers];
}

// ===== RENDER TABLE =====
function renderSuppliersTable() {
    const tbody = document.getElementById('suppliers-table-body');
    const start = (currentSupplierPage - 1) * suppliersPerPage;
    const end = start + suppliersPerPage;
    const pageSuppliers = filteredSuppliers.slice(start, end);

    tbody.innerHTML = '';

    pageSuppliers.forEach(supplier => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${supplier.id}</td>
            <td>${supplier.company}</td>
            <td>${supplier.contact}</td>
            <td>${supplier.email}</td>
            <td><span class="badge badge-info">${supplier.services}</span></td>
            <td><span class="badge ${getStatusBadgeClass(supplier.status)}">${supplier.status}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn view" onclick="viewSupplier(${supplier.id})" title="View">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn edit" onclick="editSupplier(${supplier.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteSupplier(${supplier.id})" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });

    updateSupplierPagination();
}

// ===== PAGINATION =====
function updateSupplierPagination() {
    const total = filteredSuppliers.length;
    const start = (currentSupplierPage - 1) * suppliersPerPage + 1;
    const end = Math.min(currentSupplierPage * suppliersPerPage, total);

    document.getElementById('showing-start').textContent = total > 0 ? start : 0;
    document.getElementById('showing-end').textContent = end;
    document.getElementById('total-records').textContent = total;

    document.getElementById('prev-btn').disabled = currentSupplierPage === 1;
    document.getElementById('next-btn').disabled = end >= total;
}

function previousSupplierPage() {
    if (currentSupplierPage > 1) {
        currentSupplierPage--;
        renderSuppliersTable();
    }
}

function nextSupplierPage() {
    const maxPage = Math.ceil(filteredSuppliers.length / suppliersPerPage);
    if (currentSupplierPage < maxPage) {
        currentSupplierPage++;
        renderSuppliersTable();
    }
}

function goToSupplierPage(page) {
    currentSupplierPage = page;
    renderSuppliersTable();
}

// ===== SEARCH =====
function searchSuppliers() {
    const searchTerm = document.getElementById('search-suppliers').value.toLowerCase();
    filteredSuppliers = suppliers.filter(supplier =>
        supplier.company.toLowerCase().includes(searchTerm) ||
        supplier.contact.toLowerCase().includes(searchTerm) ||
        supplier.email.toLowerCase().includes(searchTerm) ||
        supplier.services.toLowerCase().includes(searchTerm)
    );
    currentSupplierPage = 1;
    renderSuppliersTable();
}

// ===== SORT TABLE =====
let supplierSortDirection = 1;
function sortSupplierTable(columnIndex) {
    const columns = ['id', 'company', 'contact', 'email', 'services', 'status'];
    const column = columns[columnIndex];

    filteredSuppliers.sort((a, b) => {
        if (a[column] < b[column]) return -1 * supplierSortDirection;
        if (a[column] > b[column]) return 1 * supplierSortDirection;
        return 0;
    });

    supplierSortDirection *= -1;
    renderSuppliersTable();
}

// ===== MODAL FUNCTIONS =====
function openAddSupplierModal() {
    document.getElementById('modal-title').textContent = 'Add Supplier';
    document.getElementById('supplier-form').reset();
    document.getElementById('supplier-id').value = '';
    document.getElementById('supplier-modal').classList.add('active');
}

function closeSupplierModal() {
    document.getElementById('supplier-modal').classList.remove('active');
}

// ===== VIEW SUPPLIER =====
function viewSupplier(id) {
    const supplier = suppliers.find(s => s.id === id);
    if (supplier) {
        alert(`Supplier Details:\n\nCompany: ${supplier.company}\nContact: ${supplier.contact}\nEmail: ${supplier.email}\nPhone: ${supplier.phone}\nServices: ${supplier.services}\nAddress: ${supplier.address}\nStatus: ${supplier.status}`);
    }
}

// ===== EDIT SUPPLIER =====
function editSupplier(id) {
    const supplier = suppliers.find(s => s.id === id);
    if (supplier) {
        document.getElementById('modal-title').textContent = 'Edit Supplier';
        document.getElementById('supplier-id').value = supplier.id;
        document.getElementById('company-name').value = supplier.company;
        document.getElementById('contact-person').value = supplier.contact;
        document.getElementById('supplier-email').value = supplier.email;
        document.getElementById('supplier-phone').value = supplier.phone;
        document.getElementById('service-category').value = supplier.services;
        document.getElementById('supplier-address').value = supplier.address || '';
        document.getElementById('supplier-status').value = supplier.status;
        document.getElementById('supplier-modal').classList.add('active');
    }
}

// ===== SAVE SUPPLIER =====
function saveSupplier() {
    const id = document.getElementById('supplier-id').value;
    const company = document.getElementById('company-name').value.trim();
    const contact = document.getElementById('contact-person').value.trim();
    const email = document.getElementById('supplier-email').value.trim();
    const phone = document.getElementById('supplier-phone').value.trim();
    const services = document.getElementById('service-category').value;
    const address = document.getElementById('supplier-address').value.trim();
    const status = document.getElementById('supplier-status').value;

    // Validation
    if (!company || !contact || !email || !phone || !services) {
        alert('Please fill in all required fields');
        return;
    }

    if (id) {
        // Update existing
        const index = suppliers.findIndex(s => s.id === parseInt(id));
        if (index !== -1) {
            suppliers[index] = { ...suppliers[index], company, contact, email, phone, services, address, status };
        }
    } else {
        // Add new
        const newId = suppliers.length > 0 ? Math.max(...suppliers.map(s => s.id)) + 1 : 1;
        suppliers.push({ id: newId, company, contact, email, phone, services, address, status });
    }

    saveToLocalStorage('dotech_suppliers', suppliers);
    loadSuppliers();
    renderSuppliersTable();
    closeSupplierModal();
}

// ===== DELETE SUPPLIER =====
function deleteSupplier(id) {
    deleteSupplierId = id;
    document.getElementById('delete-modal').classList.add('active');
}

function confirmSupplierDelete() {
    if (deleteSupplierId) {
        suppliers = suppliers.filter(s => s.id !== deleteSupplierId);
        saveToLocalStorage('dotech_suppliers', suppliers);
        loadSuppliers();
        renderSuppliersTable();
        closeDeleteModal();
        deleteSupplierId = null;
    }
}

function closeDeleteModal() {
    document.getElementById('delete-modal').classList.remove('active');
    deleteSupplierId = null;
}
