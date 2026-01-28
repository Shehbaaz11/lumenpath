import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/layout/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';
import Suppliers from './pages/Suppliers';
import Users from './pages/Users';
import Services from './pages/Services';
import Categories from './pages/Categories';
import Payments from './pages/Payments';
import Bookings from './pages/Bookings';
import ActivityLog from './pages/ActivityLog';
import CustomerDashboard from './pages/CustomerDashboard';

function AppContent() {
    const { user } = useAuth();

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            {/* Force re-render of layout and all its state when user changes */}
                            <Layout key={user?.id || 'guest'} />
                        </ProtectedRoute>
                    }
                >
                    <Route index element={<Navigate to="/dashboard" replace />} />
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="customers" element={<Customers />} />
                    <Route path="suppliers" element={<Suppliers />} />
                    <Route path="users" element={<Users />} />
                    <Route path="services" element={<Services />} />
                    <Route path="categories" element={<Categories />} />
                    <Route path="payments" element={<Payments />} />
                    <Route path="bookings" element={<Bookings />} />
                    <Route path="customer-dashboard" element={<CustomerDashboard />} />
                    <Route path="activity-log" element={<ActivityLog />} />

                    <Route path="*" element={
                        <div className="content">
                            <div className="card">
                                <div className="card__body" style={{ textAlign: 'center', padding: '100px' }}>
                                    <i className="fas fa-tools" style={{ fontSize: '48px', color: '#ccc', marginBottom: '20px' }}></i>
                                    <h2>Under Development</h2>
                                    <p>This module is coming soon in the next update.</p>
                                </div>
                            </div>
                        </div>
                    } />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

function App() {
    return (
        <AuthProvider>
            <DataProvider>
                <AppContent />
            </DataProvider>
        </AuthProvider>
    );
}

export default App;
