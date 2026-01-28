import { createContext, useContext, useState, useEffect } from 'react';
import { customersApi, suppliersApi, usersApi } from '../services/api';

const DataContext = createContext();

export function useData() {
    const context = useContext(DataContext);
    if (!context) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
}

export function DataProvider({ children }) {
    const [customers, setCustomers] = useState([]);
    const [suppliers, setSuppliers] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Load data on mount
    useEffect(() => {
        loadAllData();
    }, []);

    const loadAllData = async () => {
        try {
            setLoading(true);
            setError(null);
            const [customersData, suppliersData, usersData] = await Promise.all([
                customersApi.getAll(),
                suppliersApi.getAll(),
                usersApi.getAll(),
            ]);
            setCustomers(customersData);
            setSuppliers(suppliersData);
            setUsers(usersData);
        } catch (err) {
            setError(err.message);
            console.error('Error loading data:', err);
        } finally {
            setLoading(false);
        }
    };

    // Customer operations
    const addCustomer = async (customer) => {
        try {
            const newCustomer = await customersApi.create(customer);
            setCustomers([...customers, newCustomer]);
            return newCustomer;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    const updateCustomer = async (id, updates) => {
        try {
            const updatedCustomer = await customersApi.update(id, updates);
            setCustomers(customers.map(c => c.id === id ? updatedCustomer : c));
            return updatedCustomer;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    const deleteCustomer = async (id) => {
        try {
            await customersApi.delete(id);
            setCustomers(customers.filter(c => c.id !== id));
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    // Supplier operations
    const addSupplier = async (supplier) => {
        try {
            const newSupplier = await suppliersApi.create(supplier);
            setSuppliers([...suppliers, newSupplier]);
            return newSupplier;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    const updateSupplier = async (id, updates) => {
        try {
            const updatedSupplier = await suppliersApi.update(id, updates);
            setSuppliers(suppliers.map(s => s.id === id ? updatedSupplier : s));
            return updatedSupplier;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    const deleteSupplier = async (id) => {
        try {
            await suppliersApi.delete(id);
            setSuppliers(suppliers.filter(s => s.id !== id));
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    // User operations
    const addUser = async (user) => {
        try {
            const newUser = await usersApi.create(user);
            setUsers([...users, newUser]);
            return newUser;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    const updateUser = async (id, updates) => {
        try {
            const updatedUser = await usersApi.update(id, updates);
            setUsers(users.map(u => u.id === id ? updatedUser : u));
            return updatedUser;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    const deleteUser = async (id) => {
        try {
            await usersApi.delete(id);
            setUsers(users.filter(u => u.id !== id));
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    const value = {
        customers,
        addCustomer,
        updateCustomer,
        deleteCustomer,
        suppliers,
        addSupplier,
        updateSupplier,
        deleteSupplier,
        users,
        addUser,
        updateUser,
        deleteUser,
        loading,
        error,
        refreshData: loadAllData,
    };

    return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}
