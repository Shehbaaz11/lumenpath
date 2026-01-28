/* ===================================
   DOTECH Admin - System Users Management
   =================================== */

let users = [];
let currentUserPage = 1;
let usersPerPage = 10;
let filteredUsers = [];
let deleteUserId = null;

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function () {
    loadUsers();
    renderUsersTable();
});

// ===== LOAD USERS =====
function loadUsers() {
    const stored = getFromLocalStorage('dotech_users');
    users = stored || [];
    filteredUsers = [...users];
}

// ===== RENDER TABLE =====
function renderUsersTable() {
    const tbody = document.getElementById('users-table-body');
    const start = (currentUserPage - 1) * usersPerPage;
    const end = start + usersPerPage;
    const pageUsers = filteredUsers.slice(start, end);

    tbody.innerHTML = '';

    pageUsers.forEach(user => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td><span class="badge ${getRoleBadgeClass(user.role)}">${user.role}</span></td>
            <td><span class="badge ${getStatusBadgeClass(user.status)}">${user.status}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn view" onclick="viewUser(${user.id})" title="View">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn edit" onclick="editUser(${user.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteUser(${user.id})" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });

    updateUserPagination();
}

// ===== PAGINATION =====
function updateUserPagination() {
    const total = filteredUsers.length;
    const start = (currentUserPage - 1) * usersPerPage + 1;
    const end = Math.min(currentUserPage * usersPerPage, total);

    document.getElementById('showing-start').textContent = total > 0 ? start : 0;
    document.getElementById('showing-end').textContent = end;
    document.getElementById('total-records').textContent = total;

    document.getElementById('prev-btn').disabled = currentUserPage === 1;
    document.getElementById('next-btn').disabled = end >= total;
}

function previousUserPage() {
    if (currentUserPage > 1) {
        currentUserPage--;
        renderUsersTable();
    }
}

function nextUserPage() {
    const maxPage = Math.ceil(filteredUsers.length / usersPerPage);
    if (currentUserPage < maxPage) {
        currentUserPage++;
        renderUsersTable();
    }
}

function goToUserPage(page) {
    currentUserPage = page;
    renderUsersTable();
}

// ===== SEARCH =====
function searchUsers() {
    const searchTerm = document.getElementById('search-users').value.toLowerCase();
    filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm) ||
        user.role.toLowerCase().includes(searchTerm)
    );
    currentUserPage = 1;
    renderUsersTable();
}

// ===== SORT TABLE =====
let userSortDirection = 1;
function sortUserTable(columnIndex) {
    const columns = ['id', 'name', 'email', 'role', 'status'];
    const column = columns[columnIndex];

    filteredUsers.sort((a, b) => {
        if (a[column] < b[column]) return -1 * userSortDirection;
        if (a[column] > b[column]) return 1 * userSortDirection;
        return 0;
    });

    userSortDirection *= -1;
    renderUsersTable();
}

// ===== MODAL FUNCTIONS =====
function openAddUserModal() {
    document.getElementById('modal-title').textContent = 'Add System User';
    document.getElementById('user-form').reset();
    document.getElementById('user-id').value = '';
    document.getElementById('user-modal').classList.add('active');
}

function closeUserModal() {
    document.getElementById('user-modal').classList.remove('active');
}

// ===== VIEW USER =====
function viewUser(id) {
    const user = users.find(u => u.id === id);
    if (user) {
        alert(`User Details:\n\nName: ${user.name}\nEmail: ${user.email}\nRole: ${user.role}\nStatus: ${user.status}`);
    }
}

// ===== EDIT USER =====
function editUser(id) {
    const user = users.find(u => u.id === id);
    if (user) {
        document.getElementById('modal-title').textContent = 'Edit System User';
        document.getElementById('user-id').value = user.id;
        document.getElementById('user-name').value = user.name;
        document.getElementById('user-email').value = user.email;
        document.getElementById('user-role').value = user.role;
        document.getElementById('user-status').value = user.status;
        document.getElementById('user-password').removeAttribute('required');
        document.getElementById('user-modal').classList.add('active');
    }
}

// ===== SAVE USER =====
function saveUser() {
    const id = document.getElementById('user-id').value;
    const name = document.getElementById('user-name').value.trim();
    const email = document.getElementById('user-email').value.trim();
    const role = document.getElementById('user-role').value;
    const password = document.getElementById('user-password').value;
    const status = document.getElementById('user-status').value;

    // Validation
    if (!name || !email || !role) {
        alert('Please fill in all required fields');
        return;
    }

    if (!id && !password) {
        alert('Password is required for new users');
        return;
    }

    if (password && password.length < 8) {
        alert('Password must be at least 8 characters');
        return;
    }

    if (id) {
        // Update existing
        const index = users.findIndex(u => u.id === parseInt(id));
        if (index !== -1) {
            users[index] = { ...users[index], name, email, role, status };
        }
    } else {
        // Add new
        const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
        users.push({ id: newId, name, email, role, status });
    }

    saveToLocalStorage('dotech_users', users);
    loadUsers();
    renderUsersTable();
    closeUserModal();
    document.getElementById('user-password').setAttribute('required', 'required');
}

// ===== DELETE USER =====
function deleteUser(id) {
    deleteUserId = id;
    document.getElementById('delete-modal').classList.add('active');
}

function confirmUserDelete() {
    if (deleteUserId) {
        users = users.filter(u => u.id !== deleteUserId);
        saveToLocalStorage('dotech_users', users);
        loadUsers();
        renderUsersTable();
        closeDeleteModal();
        deleteUserId = null;
    }
}

function closeDeleteModal() {
    document.getElementById('delete-modal').classList.remove('active');
    deleteUserId = null;
}
