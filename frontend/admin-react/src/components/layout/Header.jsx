import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Header({ title, onMenuToggle }) {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const getInitials = (name) => {
        if (!name) return 'A';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    };

    return (
        <header className="header">
            <div className="header__left">
                <button className="hamburger-btn" onClick={onMenuToggle} aria-label="Toggle menu">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                <h2 className="header__title">{title || 'Dashboard'}</h2>
            </div>

            <div className="header__right">
                {/* Notifications */}
                <button className="header__icon-btn" title="Notifications">
                    <i className="fas fa-bell"></i>
                    <span className="notification-badge">3</span>
                </button>

                {/* Profile Dropdown */}
                <div className="profile-dropdown" ref={dropdownRef}>
                    <button
                        className="profile-trigger"
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    >
                        <div className="profile-avatar">
                            {getInitials(user?.fullName || user?.name)}
                        </div>
                        <div className="profile-info">
                            <span className="profile-name">{user?.fullName || user?.name || 'Admin'}</span>
                            <span className="profile-role">{user?.role || user?.roles?.[0] || 'Administrator'}</span>
                        </div>
                        <i className={`fas fa-chevron-down dropdown-arrow ${isDropdownOpen ? 'open' : ''}`}></i>
                    </button>

                    {isDropdownOpen && (
                        <div className="dropdown-menu">
                            <div className="dropdown-header">
                                <div className="dropdown-avatar">
                                    {getInitials(user?.fullName || user?.name)}
                                </div>
                                <div className="dropdown-user-info">
                                    <strong>{user?.fullName || user?.name || 'Admin'}</strong>
                                    <span>{user?.email || 'admin@dotech.qa'}</span>
                                </div>
                            </div>
                            <div className="dropdown-divider"></div>
                            <button className="dropdown-item">
                                <i className="fas fa-user"></i>
                                My Profile
                            </button>
                            <button className="dropdown-item">
                                <i className="fas fa-cog"></i>
                                Settings
                            </button>
                            <button className="dropdown-item">
                                <i className="fas fa-question-circle"></i>
                                Help & Support
                            </button>
                            <div className="dropdown-divider"></div>
                            <button className="dropdown-item logout" onClick={handleLogout}>
                                <i className="fas fa-sign-out-alt"></i>
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <style>{`
                .header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 0 24px;
                    height: 70px;
                    background: white;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.08);
                    position: sticky;
                    top: 0;
                    z-index: 100;
                }

                .header__left {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                }

                .hamburger-btn {
                    display: none;
                    flex-direction: column;
                    justify-content: space-around;
                    width: 28px;
                    height: 24px;
                    padding: 0;
                    background: transparent;
                    border: none;
                    cursor: pointer;
                }

                .hamburger-btn span {
                    display: block;
                    width: 100%;
                    height: 3px;
                    background: #1E293B;
                    border-radius: 3px;
                    transition: all 0.3s ease;
                }

                .header__title {
                    font-family: 'Montserrat', sans-serif;
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: #1E293B;
                    margin: 0;
                }

                .header__right {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                }

                .header__icon-btn {
                    position: relative;
                    width: 40px;
                    height: 40px;
                    border-radius: 10px;
                    border: none;
                    background: #F8F9FA;
                    color: #64748B;
                    font-size: 18px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }

                .header__icon-btn:hover {
                    background: #E2E8F0;
                    color: #14649C;
                }

                .notification-badge {
                    position: absolute;
                    top: 4px;
                    right: 4px;
                    width: 18px;
                    height: 18px;
                    background: #EF4444;
                    color: white;
                    font-size: 10px;
                    font-weight: 700;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .profile-dropdown {
                    position: relative;
                }

                .profile-trigger {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 6px 12px 6px 6px;
                    border-radius: 50px;
                    border: 1px solid #E2E8F0;
                    background: white;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }

                .profile-trigger:hover {
                    background: #F8F9FA;
                    border-color: #CBD5E1;
                }

                .profile-avatar {
                    width: 38px;
                    height: 38px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #14649C 0%, #0F4D7A 100%);
                    color: white;
                    font-size: 14px;
                    font-weight: 700;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .profile-info {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                }

                .profile-name {
                    font-size: 14px;
                    font-weight: 600;
                    color: #1E293B;
                }

                .profile-role {
                    font-size: 12px;
                    color: #64748B;
                }

                .dropdown-arrow {
                    font-size: 12px;
                    color: #64748B;
                    transition: transform 0.3s ease;
                }

                .dropdown-arrow.open {
                    transform: rotate(180deg);
                }

                .dropdown-menu {
                    position: absolute;
                    top: calc(100% + 8px);
                    right: 0;
                    width: 280px;
                    background: white;
                    border-radius: 12px;
                    box-shadow: 0 10px 40px rgba(0,0,0,0.15);
                    overflow: hidden;
                    animation: dropdownFadeIn 0.2s ease;
                    z-index: 1000;
                }

                @keyframes dropdownFadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .dropdown-header {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 16px;
                    background: linear-gradient(135deg, #14649C 0%, #0F4D7A 100%);
                    color: white;
                }

                .dropdown-avatar {
                    width: 48px;
                    height: 48px;
                    border-radius: 50%;
                    background: rgba(255,255,255,0.2);
                    color: white;
                    font-size: 18px;
                    font-weight: 700;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border: 2px solid rgba(255,255,255,0.3);
                }

                .dropdown-user-info {
                    display: flex;
                    flex-direction: column;
                }

                .dropdown-user-info strong {
                    font-size: 15px;
                    font-weight: 600;
                }

                .dropdown-user-info span {
                    font-size: 12px;
                    opacity: 0.8;
                }

                .dropdown-divider {
                    height: 1px;
                    background: #E2E8F0;
                }

                .dropdown-item {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    width: 100%;
                    padding: 12px 16px;
                    border: none;
                    background: transparent;
                    font-size: 14px;
                    color: #1E293B;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    text-align: left;
                }

                .dropdown-item:hover {
                    background: #F8F9FA;
                }

                .dropdown-item i {
                    width: 20px;
                    color: #64748B;
                }

                .dropdown-item.logout {
                    color: #EF4444;
                }

                .dropdown-item.logout i {
                    color: #EF4444;
                }

                .dropdown-item.logout:hover {
                    background: #FEE2E2;
                }

                @media screen and (max-width: 768px) {
                    .hamburger-btn {
                        display: flex;
                    }

                    .header__title {
                        font-size: 1.25rem;
                    }

                    .profile-info {
                        display: none;
                    }

                    .dropdown-arrow {
                        display: none;
                    }

                    .profile-trigger {
                        padding: 4px;
                        border-radius: 50%;
                    }

                    .header__icon-btn {
                        width: 36px;
                        height: 36px;
                    }
                }
            `}</style>
        </header>
    );
}
