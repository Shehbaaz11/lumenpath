const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5251/api';

// Generic API call function
async function apiCall(endpoint, options = {}) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
        ...options,
    });

    if (!response.ok) {
        const error = await response.text();
        throw new Error(`API Error: ${response.statusText} - ${error}`);
    }

    // Handle 204 No Content
    if (response.status === 204) {
        return null;
    }

    return response.json();
}

// Customer API
export const customersApi = {
    getAll: () => apiCall('/Customers'),
    getById: (id) => apiCall(`/Customers/${id}`),
    create: (customer) => apiCall('/Customers', {
        method: 'POST',
        body: JSON.stringify(customer),
    }),
    update: (id, customer) => apiCall(`/Customers/${id}`, {
        method: 'PUT',
        body: JSON.stringify(customer),
    }),
    delete: (id) => apiCall(`/Customers/${id}`, { method: 'DELETE' }),
};

// Supplier API
export const suppliersApi = {
    getAll: () => apiCall('/Suppliers'),
    getById: (id) => apiCall(`/Suppliers/${id}`),
    create: (supplier) => apiCall('/Suppliers', {
        method: 'POST',
        body: JSON.stringify(supplier),
    }),
    update: (id, supplier) => apiCall(`/Suppliers/${id}`, {
        method: 'PUT',
        body: JSON.stringify(supplier),
    }),
    delete: (id) => apiCall(`/Suppliers/${id}`, { method: 'DELETE' }),
};

// System Users API
export const usersApi = {
    getAll: () => apiCall('/SystemUsers'),
    getById: (id) => apiCall(`/SystemUsers/${id}`),
    create: (user) => apiCall('/SystemUsers', {
        method: 'POST',
        body: JSON.stringify(user),
    }),
    update: (id, user) => apiCall(`/SystemUsers/${id}`, {
        method: 'PUT',
        body: JSON.stringify(user),
    }),
    delete: (id) => apiCall(`/SystemUsers/${id}`, { method: 'DELETE' }),
};

// Bookings API
export const bookingsApi = {
    getAll: () => apiCall('/Bookings'),
    getById: (id) => apiCall(`/Bookings/${id}`),
    create: (booking) => apiCall('/Bookings', {
        method: 'POST',
        body: JSON.stringify(booking),
    }),
    update: (id, booking) => apiCall(`/Bookings/${id}`, {
        method: 'PUT',
        body: JSON.stringify(booking),
    }),
    delete: (id) => apiCall(`/Bookings/${id}`, { method: 'DELETE' }),
};

// Services API
export const servicesApi = {
    getAll: () => apiCall('/Services'),
    getById: (id) => apiCall(`/Services/${id}`),
    create: (service) => apiCall('/Services', {
        method: 'POST',
        body: JSON.stringify(service),
    }),
    update: (id, service) => apiCall(`/Services/${id}`, {
        method: 'PUT',
        body: JSON.stringify(service),
    }),
    delete: (id) => apiCall(`/Services/${id}`, { method: 'DELETE' }),
};

// Categories API
export const categoriesApi = {
    getAll: () => apiCall('/Categories'),
    getById: (id) => apiCall(`/Categories/${id}`),
    create: (category) => apiCall('/Categories', {
        method: 'POST',
        body: JSON.stringify(category),
    }),
    update: (id, category) => apiCall(`/Categories/${id}`, {
        method: 'PUT',
        body: JSON.stringify(category),
    }),
    delete: (id) => apiCall(`/Categories/${id}`, { method: 'DELETE' }),
};

// Combined API object for convenience
export const api = {
    getCustomers: () => customersApi.getAll(),
    getCustomer: (id) => customersApi.getById(id),
    createCustomer: (customer) => customersApi.create(customer),
    updateCustomer: (id, customer) => customersApi.update(id, customer),
    deleteCustomer: (id) => customersApi.delete(id),

    getSuppliers: () => suppliersApi.getAll(),
    getSupplier: (id) => suppliersApi.getById(id),
    createSupplier: (supplier) => suppliersApi.create(supplier),
    updateSupplier: (id, supplier) => suppliersApi.update(id, supplier),
    deleteSupplier: (id) => suppliersApi.delete(id),

    getUsers: () => usersApi.getAll(),
    getUser: (id) => usersApi.getById(id),
    createUser: (user) => usersApi.create(user),
    updateUser: (id, user) => usersApi.update(id, user),
    deleteUser: (id) => usersApi.delete(id),

    getBookings: () => bookingsApi.getAll(),
    getBooking: (id) => bookingsApi.getById(id),
    createBooking: (booking) => bookingsApi.create(booking),
    updateBooking: (id, booking) => bookingsApi.update(id, booking),
    deleteBooking: (id) => bookingsApi.delete(id),

    getServices: () => servicesApi.getAll(),
    getService: (id) => servicesApi.getById(id),
    createService: (service) => servicesApi.create(service),
    updateService: (id, service) => servicesApi.update(id, service),
    deleteService: (id) => servicesApi.delete(id),

    getCategories: () => categoriesApi.getAll(),
    getCategory: (id) => categoriesApi.getById(id),
    createCategory: (category) => categoriesApi.create(category),
    updateCategory: (id, category) => categoriesApi.update(id, category),
    deleteCategory: (id) => categoriesApi.delete(id),
};
