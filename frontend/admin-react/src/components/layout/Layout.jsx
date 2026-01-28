import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

function Layout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const location = useLocation();

    // Get page title based on route
    const getPageTitle = () => {
        const path = location.pathname;
        const titles = {
            '/dashboard': 'Dashboard',
            '/customers': 'Customers',
            '/suppliers': 'Suppliers',
            '/users': 'System Users',
            '/services': 'Manage Services',
            '/bookings': 'Service Bookings',
            '/activity-log': 'Activity Logs',
            '/settings': 'Settings',
            '/help': 'Help & Support',
        };
        return titles[path] || 'Dashboard';
    };

    // Close sidebar when route changes (for mobile)
    useEffect(() => {
        setIsSidebarOpen(false);
    }, [location.pathname]);

    // Close sidebar when screen is resized to desktop
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 768) {
                setIsSidebarOpen(false);
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div className="admin-container">
            <Sidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />
            <main className="main-content">
                <Header
                    title={getPageTitle()}
                    onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
                />
                <Outlet />
            </main>

            <style>{`
                .admin-container {
                    display: flex;
                    min-height: 100vh;
                }

                .main-content {
                    margin-left: 260px;
                    flex: 1;
                    min-height: 100vh;
                    background: #F8F9FA;
                }

                @media screen and (max-width: 768px) {
                    .main-content {
                        margin-left: 0;
                    }
                }
            `}</style>
        </div>
    );
}

export default Layout;
