import { useState, useEffect } from 'react';
import SearchBar from '../components/common/SearchBar';
import { getStatusBadgeClass } from '../utils/helpers';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5251/api';

function Bookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/Bookings`);
            const data = await response.json();
            setBookings(data);
        } catch (err) {
            console.error('Error fetching bookings:', err);
        } finally {
            setLoading(false);
        }
    };

    const getBookingStatusClass = (status) => {
        switch (status?.toLowerCase()) {
            case 'requested': return 'badge-info';
            case 'accepted': return 'badge-primary';
            case 'completed': return 'badge-success';
            case 'cancelled': return 'badge-danger';
            case 'in_progress': return 'badge-warning';
            default: return 'badge-secondary';
        }
    };

    const filteredBookings = bookings.filter(b =>
        b.bookingReference.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.serviceName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return <div className="content"><div className="loading-spinner"></div></div>;

    return (
        <div className="content">
            <div className="card">
                <div className="card__header">
                    <h2 className="card__title">Service Bookings (CRM)</h2>
                    <div className="card__actions">
                        <button className="btn btn-outline">
                            <i className="fas fa-download"></i> Export
                        </button>
                    </div>
                </div>
                <div className="card__body">
                    <SearchBar
                        value={searchTerm}
                        onChange={setSearchTerm}
                        placeholder="Search reference, customer, or service..."
                    />

                    <div className="table-container">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Ref ID</th>
                                    <th>Customer</th>
                                    <th>Service</th>
                                    <th>Provider</th>
                                    <th>Scheduled Date</th>
                                    <th>Price</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredBookings.length === 0 ? (
                                    <tr><td colSpan="8" style={{ textAlign: 'center', padding: '40px' }}>No bookings found</td></tr>
                                ) : (
                                    filteredBookings.map(booking => (
                                        <tr key={booking.id}>
                                            <td><strong>{booking.bookingReference}</strong></td>
                                            <td>{booking.customerName}</td>
                                            <td>{booking.serviceName}</td>
                                            <td>{booking.serviceProvider}</td>
                                            <td>{new Date(booking.scheduledDate).toLocaleDateString()}</td>
                                            <td>{booking.finalPrice} QAR</td>
                                            <td>
                                                <span className={`badge ${getBookingStatusClass(booking.status)}`}>
                                                    {booking.status}
                                                </span>
                                            </td>
                                            <td>
                                                <button className="action-btn"><i className="fas fa-eye"></i></button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Bookings;
