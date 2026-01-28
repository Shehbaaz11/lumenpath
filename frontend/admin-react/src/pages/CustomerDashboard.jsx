import { useState, useEffect } from 'react';
import { api } from '../services/api';
import '../styles/CustomerDashboard.css';

export default function CustomerDashboard() {
    const [customers, setCustomers] = useState([]);
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [customerBookings, setCustomerBookings] = useState([]);
    const [customerStats, setCustomerStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        loadCustomers();
    }, []);

    useEffect(() => {
        if (selectedCustomer) {
            loadCustomerDetails(selectedCustomer.id);
        }
    }, [selectedCustomer]);

    const loadCustomers = async () => {
        try {
            setLoading(true);
            const data = await api.getCustomers();
            setCustomers(data);
            if (data.length > 0) {
                setSelectedCustomer(data[0]);
            }
        } catch (error) {
            console.error('Error loading customers:', error);
        } finally {
            setLoading(false);
        }
    };

    const loadCustomerDetails = async (customerId) => {
        try {
            // Load customer bookings
            const allBookings = await api.getBookings();
            const customerBookings = allBookings.filter(b => b.customerId === customerId);
            setCustomerBookings(customerBookings);

            // Calculate stats
            const stats = {
                totalBookings: customerBookings.length,
                completedBookings: customerBookings.filter(b => b.status === 'Completed').length,
                pendingBookings: customerBookings.filter(b =>
                    b.status === 'Requested' || b.status === 'Confirmed'
                ).length,
                cancelledBookings: customerBookings.filter(b => b.status === 'Cancelled').length,
                totalSpent: customerBookings.reduce((sum, b) => sum + (b.finalPrice || 0), 0)
            };
            setCustomerStats(stats);
        } catch (error) {
            console.error('Error loading customer details:', error);
        }
    };

    const filteredCustomers = customers.filter(customer =>
        customer.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.phoneNumber?.includes(searchTerm)
    );

    const getStatusBadgeClass = (status) => {
        const classes = {
            'Requested': 'badge-warning',
            'Confirmed': 'badge-info',
            'InProgress': 'badge-primary',
            'Completed': 'badge-success',
            'Cancelled': 'badge-danger'
        };
        return classes[status] || 'badge-secondary';
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="content">
                <div className="loading-state">
                    <i className="fas fa-spinner fa-spin"></i>
                    <p>Loading customer data...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="content customer-dashboard">
            <div className="page-header">
                <div>
                    <h1>Customer Dashboard</h1>
                    <p className="page-subtitle">View and manage customer accounts and bookings</p>
                </div>
            </div>

            <div className="customer-dashboard__grid">
                {/* Customer List Sidebar */}
                <aside className="customer-list">
                    <div className="customer-list__header">
                        <h3>Customers ({customers.length})</h3>
                        <div className="search-box">
                            <i className="fas fa-search"></i>
                            <input
                                type="text"
                                placeholder="Search customers..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="customer-list__items">
                        {filteredCustomers.map(customer => (
                            <div
                                key={customer.id}
                                className={`customer-item ${selectedCustomer?.id === customer.id ? 'active' : ''}`}
                                onClick={() => setSelectedCustomer(customer)}
                            >
                                <div className="customer-item__avatar">
                                    <i className="fas fa-user-circle"></i>
                                </div>
                                <div className="customer-item__info">
                                    <h4>{customer.fullName || 'N/A'}</h4>
                                    <p>{customer.email}</p>
                                    <small>{customer.phoneNumber}</small>
                                </div>
                            </div>
                        ))}
                    </div>
                </aside>

                {/* Customer Details */}
                <main className="customer-details">
                    {selectedCustomer ? (
                        <>
                            {/* Customer Header */}
                            <div className="customer-header">
                                <div className="customer-header__avatar">
                                    <i className="fas fa-user-circle"></i>
                                </div>
                                <div className="customer-header__info">
                                    <h2>{selectedCustomer.fullName || 'N/A'}</h2>
                                    <p>{selectedCustomer.email}</p>
                                    <div className="customer-header__meta">
                                        <span><i className="fas fa-phone"></i> {selectedCustomer.phoneNumber}</span>
                                        <span><i className="fas fa-calendar"></i> Joined {formatDate(selectedCustomer.createdAt)}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Stats Cards */}
                            {customerStats && (
                                <div className="stats-grid">
                                    <div className="stat-card stat-card--primary">
                                        <div className="stat-card__icon">
                                            <i className="fas fa-calendar-check"></i>
                                        </div>
                                        <div className="stat-card__content">
                                            <h3>{customerStats.totalBookings}</h3>
                                            <p>Total Bookings</p>
                                        </div>
                                    </div>
                                    <div className="stat-card stat-card--success">
                                        <div className="stat-card__icon">
                                            <i className="fas fa-check-circle"></i>
                                        </div>
                                        <div className="stat-card__content">
                                            <h3>{customerStats.completedBookings}</h3>
                                            <p>Completed</p>
                                        </div>
                                    </div>
                                    <div className="stat-card stat-card--warning">
                                        <div className="stat-card__icon">
                                            <i className="fas fa-clock"></i>
                                        </div>
                                        <div className="stat-card__content">
                                            <h3>{customerStats.pendingBookings}</h3>
                                            <p>Pending</p>
                                        </div>
                                    </div>
                                    <div className="stat-card stat-card--info">
                                        <div className="stat-card__icon">
                                            <i className="fas fa-money-bill-wave"></i>
                                        </div>
                                        <div className="stat-card__content">
                                            <h3>{customerStats.totalSpent.toFixed(2)} QAR</h3>
                                            <p>Total Spent</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Tabs */}
                            <div className="tabs">
                                <button
                                    className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('overview')}
                                >
                                    <i className="fas fa-th-large"></i> Overview
                                </button>
                                <button
                                    className={`tab ${activeTab === 'bookings' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('bookings')}
                                >
                                    <i className="fas fa-calendar-alt"></i> Bookings ({customerBookings.length})
                                </button>
                                <button
                                    className={`tab ${activeTab === 'profile' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('profile')}
                                >
                                    <i className="fas fa-user"></i> Profile
                                </button>
                            </div>

                            {/* Tab Content */}
                            <div className="tab-content">
                                {activeTab === 'overview' && (
                                    <div className="overview-tab">
                                        <div className="card">
                                            <div className="card__header">
                                                <h3>Recent Bookings</h3>
                                            </div>
                                            <div className="card__body">
                                                {customerBookings.length > 0 ? (
                                                    <div className="bookings-list">
                                                        {customerBookings.slice(0, 5).map(booking => (
                                                            <div key={booking.id} className="booking-item">
                                                                <div className="booking-item__header">
                                                                    <h4>{booking.serviceName || 'Service'}</h4>
                                                                    <span className={`badge ${getStatusBadgeClass(booking.status)}`}>
                                                                        {booking.status}
                                                                    </span>
                                                                </div>
                                                                <div className="booking-item__details">
                                                                    <span><i className="fas fa-calendar"></i> {formatDate(booking.scheduledDate)}</span>
                                                                    <span><i className="fas fa-user"></i> {booking.serviceProvider || 'Provider'}</span>
                                                                    <span><i className="fas fa-money-bill-wave"></i> {booking.finalPrice} QAR</span>
                                                                </div>
                                                                <div className="booking-item__footer">
                                                                    <small>Ref: {booking.bookingReference}</small>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                ) : (
                                                    <div className="empty-state">
                                                        <i className="fas fa-calendar-times"></i>
                                                        <p>No bookings yet</p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'bookings' && (
                                    <div className="bookings-tab">
                                        <div className="card">
                                            <div className="card__header">
                                                <h3>All Bookings</h3>
                                            </div>
                                            <div className="card__body">
                                                {customerBookings.length > 0 ? (
                                                    <div className="table-responsive">
                                                        <table className="table">
                                                            <thead>
                                                                <tr>
                                                                    <th>Reference</th>
                                                                    <th>Service</th>
                                                                    <th>Provider</th>
                                                                    <th>Date</th>
                                                                    <th>Amount</th>
                                                                    <th>Status</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {customerBookings.map(booking => (
                                                                    <tr key={booking.id}>
                                                                        <td>{booking.bookingReference}</td>
                                                                        <td>{booking.serviceName || 'N/A'}</td>
                                                                        <td>{booking.serviceProvider || 'N/A'}</td>
                                                                        <td>{formatDate(booking.scheduledDate)}</td>
                                                                        <td>{booking.finalPrice} QAR</td>
                                                                        <td>
                                                                            <span className={`badge ${getStatusBadgeClass(booking.status)}`}>
                                                                                {booking.status}
                                                                            </span>
                                                                        </td>
                                                                    </tr>
                                                                ))}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                ) : (
                                                    <div className="empty-state">
                                                        <i className="fas fa-calendar-times"></i>
                                                        <p>No bookings found</p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'profile' && (
                                    <div className="profile-tab">
                                        <div className="card">
                                            <div className="card__header">
                                                <h3>Customer Information</h3>
                                            </div>
                                            <div className="card__body">
                                                <div className="info-grid">
                                                    <div className="info-item">
                                                        <label>Full Name</label>
                                                        <p>{selectedCustomer.fullName || 'N/A'}</p>
                                                    </div>
                                                    <div className="info-item">
                                                        <label>Email</label>
                                                        <p>{selectedCustomer.email}</p>
                                                    </div>
                                                    <div className="info-item">
                                                        <label>Phone Number</label>
                                                        <p>{selectedCustomer.phoneNumber}</p>
                                                    </div>
                                                    <div className="info-item">
                                                        <label>Customer ID</label>
                                                        <p>#{selectedCustomer.id}</p>
                                                    </div>
                                                    <div className="info-item">
                                                        <label>Registration Date</label>
                                                        <p>{formatDate(selectedCustomer.createdAt)}</p>
                                                    </div>
                                                    <div className="info-item">
                                                        <label>Last Updated</label>
                                                        <p>{formatDate(selectedCustomer.updatedAt)}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </>
                    ) : (
                        <div className="empty-state">
                            <i className="fas fa-users"></i>
                            <p>Select a customer to view details</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
