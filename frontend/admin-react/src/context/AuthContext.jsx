import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('admin_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        // Multi-role simulation for demo
        let userData = null;

        if (email === 'admin@dotech.qa' && password === 'Admin@123') {
            userData = { id: 1, email, name: 'Super Admin', role: 'Super Admin' };
        } else if (email === 'manager@dotech.qa') {
            userData = { id: 2, email, name: 'Operation Manager', role: 'Manager' };
        } else if (email === 'supplier@dotech.qa') {
            userData = { id: 3, email, name: 'Qatar Clean Services', role: 'Supplier' };
        } else if (email === 'customer@dotech.qa') {
            userData = { id: 4, email, name: 'Ahmed Al-Mansoori', role: 'Customer' };
        }

        if (userData) {
            setUser(userData);
            localStorage.setItem('admin_user', JSON.stringify(userData));
            return { success: true };
        }

        return { success: false, error: 'Invalid email or password' };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('admin_user');
    };

    const value = {
        user,
        login,
        logout,
        loading,
        isAuthenticated: !!user
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
