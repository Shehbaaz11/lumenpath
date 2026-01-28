import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function Sidebar({ isOpen, onClose }) {
    const location = useLocation();
    const { user } = useAuth();

    const isActive = (path) => {
        return location.pathname === path ? 'active' : '';
    };

    const role = user?.role || 'Guest';

    // Define navigation structure with role-based access
    const navSections = [
        {
            title: 'General',
            roles: ['Super Admin', 'Admin', 'Manager', 'Support', 'Supplier', 'Customer'],
            items: [
                { path: '/dashboard', icon: 'fas fa-th-large', label: 'Dashboard', roles: ['Super Admin', 'Admin', 'Manager', 'Support', 'Supplier', 'Customer'] },
            ]
        },
        {
            title: 'Operations',
            roles: ['Super Admin', 'Admin', 'Manager', 'Support'],
            items: [
                { path: '/bookings', icon: 'fas fa-calendar-check', label: 'Bookings', roles: ['Super Admin', 'Admin', 'Manager', 'Support'] },
                { path: '/customer-dashboard', icon: 'fas fa-user-chart', label: 'Customer Dashboard', roles: ['Super Admin', 'Admin', 'Manager', 'Support'] },
                { path: '/payments', icon: 'fas fa-file-invoice-dollar', label: 'Payments & Receipts', roles: ['Super Admin', 'Admin', 'Manager'] },
                { path: '/customers', icon: 'fas fa-users', label: 'Customers', roles: ['Super Admin', 'Admin', 'Manager', 'Support'] },
            ]
        },
        {
            title: 'Service Master',
            roles: ['Super Admin', 'Admin', 'Manager'],
            items: [
                { path: '/services', icon: 'fas fa-concierge-bell', label: 'Services Master', roles: ['Super Admin', 'Admin', 'Manager'] },
                { path: '/categories', icon: 'fas fa-tags', label: 'Categories Master', roles: ['Super Admin', 'Admin'] },
            ]
        },
        {
            title: 'Partners',
            roles: ['Super Admin', 'Admin', 'Manager'],
            items: [
                { path: '/suppliers', icon: 'fas fa-truck', label: 'Suppliers', roles: ['Super Admin', 'Admin', 'Manager'] },
            ]
        },
        {
            title: 'Vendor Portal',
            roles: ['Supplier'],
            items: [
                { path: '/my-services', icon: 'fas fa-concierge-bell', label: 'My Services', roles: ['Supplier'] },
                { path: '/my-bookings', icon: 'fas fa-calendar-alt', label: 'Job Requests', roles: ['Supplier'] },
            ]
        },
        {
            title: 'Customer Portal',
            roles: ['Customer'],
            items: [
                { path: '/my-requests', icon: 'fas fa-shopping-cart', label: 'My Requests', roles: ['Customer'] },
                { path: '/book-service', icon: 'fas fa-plus-circle', label: 'Book Service', roles: ['Customer'] },
            ]
        },
        {
            title: 'System Control',
            roles: ['Super Admin', 'Admin'],
            items: [
                { path: '/users', icon: 'fas fa-user-shield', label: 'System Users', roles: ['Super Admin'] },
                { path: '/activity-log', icon: 'fas fa-history', label: 'Activity Logs', roles: ['Super Admin', 'Admin'] },
                { path: '/settings', icon: 'fas fa-cog', label: 'Settings', roles: ['Super Admin', 'Admin'] },
            ]
        }
    ];

    // Filter sections and items based on role
    const filteredSections = navSections
        .filter(section => section.roles.includes(role))
        .map(section => ({
            ...section,
            items: section.items.filter(item => item.roles.includes(role))
        }))
        .filter(section => section.items.length > 0);

    return (
        <>
            {/* Overlay for mobile */}
            <div
                className={`sidebar-overlay ${isOpen ? 'active' : ''}`}
                onClick={onClose}
            ></div>

            <aside className={`sidebar ${isOpen ? 'active' : ''}`}>
                <div className="sidebar__header">
                    <div className="sidebar__logo">
                        <div className="logo-icon">
                            <i className="fas fa-bolt"></i>
                        </div>
                        <div className="logo-text">
                            <h2>DOTECH</h2>
                            <p>{role} Panel</p>
                        </div>
                    </div>
                    <button className="sidebar__close" onClick={onClose}>
                        <i className="fas fa-times"></i>
                    </button>
                </div>

                <nav className="sidebar__nav">
                    {filteredSections.map((section, idx) => (
                        <div className="nav-section" key={idx}>
                            <span className="nav-section__title">{section.title}</span>
                            <ul>
                                {section.items.map((item) => (
                                    <li className="nav__item" key={item.path}>
                                        <Link
                                            to={item.path}
                                            className={`nav__link ${isActive(item.path)}`}
                                            onClick={onClose}
                                        >
                                            <i className={`nav__icon ${item.icon}`}></i>
                                            <span>{item.label}</span>
                                            {isActive(item.path) && <div className="nav__indicator"></div>}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    <div className="nav-section">
                        <span className="nav-section__title">Support</span>
                        <ul>
                            <li className="nav__item">
                                <Link to="/help" className="nav__link" onClick={onClose}>
                                    <i className="nav__icon fas fa-question-circle"></i>
                                    <span>Help & Support</span>
                                </Link>
                            </li>
                        </ul>
                    </div>
                </nav>

                <div className="sidebar__footer">
                    <div className="sidebar__version">
                        <i className="fas fa-code-branch"></i>
                        <span>v1.0.0</span>
                    </div>
                </div>
            </aside>

            <style>{`
                .sidebar-overlay {
                    display: none;
                    position: fixed;
                    inset: 0;
                    background: rgba(0, 0, 0, 0.5);
                    z-index: 999;
                    opacity: 0;
                    transition: opacity 0.3s ease;
                }

                .sidebar-overlay.active {
                    opacity: 1;
                    display: block;
                }

                .sidebar {
                    width: 260px;
                    background: linear-gradient(180deg, #1E293B 0%, #0F172A 100%);
                    color: white;
                    position: fixed;
                    height: 100vh;
                    display: flex;
                    flex-direction: column;
                    z-index: 1000;
                    transition: transform 0.3s ease;
                }

                .sidebar__header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 20px;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                }

                .sidebar__logo {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                }

                .logo-icon {
                    width: 42px;
                    height: 42px;
                    background: linear-gradient(135deg, #14649C 0%, #0F4D7A 100%);
                    border-radius: 10px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 20px;
                    color: white;
                }

                .logo-text h2 {
                    font-family: 'Montserrat', sans-serif;
                    font-size: 1.4rem;
                    font-weight: 800;
                    letter-spacing: 1px;
                    margin: 0;
                }

                .logo-text p {
                    font-size: 0.7rem;
                    color: #94A3B8;
                    margin: 2px 0 0;
                }

                .sidebar__close {
                    display: none;
                    width: 32px;
                    height: 32px;
                    border-radius: 8px;
                    border: none;
                    background: rgba(255, 255, 255, 0.1);
                    color: white;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }

                .sidebar__close:hover {
                    background: rgba(255, 255, 255, 0.2);
                }

                .sidebar__nav {
                    flex: 1;
                    padding: 20px 0;
                    overflow-y: auto;
                }

                .nav-section {
                    margin-bottom: 24px;
                }

                .nav-section__title {
                    display: block;
                    padding: 0 24px;
                    margin-bottom: 12px;
                    font-size: 0.7rem;
                    font-weight: 600;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    color: #64748B;
                }

                .nav__item {
                    list-style: none;
                }

                .nav__link {
                    display: flex;
                    align-items: center;
                    padding: 12px 24px;
                    color: #94A3B8;
                    text-decoration: none;
                    font-size: 0.9rem;
                    font-weight: 500;
                    transition: all 0.3s ease;
                    position: relative;
                    margin: 4px 12px;
                    border-radius: 10px;
                }

                .nav__link:hover {
                    background: rgba(255, 255, 255, 0.08);
                    color: white;
                }

                .nav__link.active {
                    background: linear-gradient(135deg, #14649C 0%, #0F4D7A 100%);
                    color: white;
                    box-shadow: 0 4px 15px rgba(20, 100, 156, 0.4);
                }

                .nav__icon {
                    margin-right: 14px;
                    font-size: 1.1rem;
                    width: 22px;
                    text-align: center;
                }

                .nav__indicator {
                    position: absolute;
                    right: 12px;
                    width: 6px;
                    height: 6px;
                    background: white;
                    border-radius: 50%;
                }

                .sidebar__footer {
                    padding: 20px;
                    border-top: 1px solid rgba(255, 255, 255, 0.1);
                }

                .sidebar__version {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 0.75rem;
                    color: #64748B;
                    padding: 12px 16px;
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 8px;
                }

                @media screen and (max-width: 768px) {
                    .sidebar-overlay {
                        display: block;
                    }

                    .sidebar {
                        transform: translateX(-100%);
                    }

                    .sidebar.active {
                        transform: translateX(0);
                    }

                    .sidebar__close {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                }
            `}</style>
        </>
    );
}

export default Sidebar;
