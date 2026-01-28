import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

function Payments() {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedPayment, setSelectedPayment] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const { user } = useAuth();

    useEffect(() => {
        fetchPayments();
    }, []);

    const fetchPayments = async () => {
        try {
            const response = await fetch('http://localhost:5251/api/Payments');
            const data = await response.json();
            setPayments(data);
        } catch (error) {
            console.error('Error fetching payments:', error);
            // Fallback for demo
            setPayments([
                { id: 1, bookingReference: 'BK-1001', customerName: 'Ahmed Al-Mansoori', serviceName: 'AC Deep Cleaning', amount: 350.00, currency: 'QAR', status: 'Succeeded', paymentMethod: 'Credit Card', paidAt: '2026-01-13T10:00:00', createdAt: '2026-01-13T09:45:00' },
                { id: 2, bookingReference: 'BK-1002', customerName: 'Fatima Hassan', serviceName: 'Home Sanitization', amount: 500.00, currency: 'QAR', status: 'Succeeded', paymentMethod: 'Apple Pay', paidAt: '2026-01-13T11:20:00', createdAt: '2026-01-13T11:15:00' },
                { id: 3, bookingReference: 'BK-1003', customerName: 'John Smith', serviceName: 'Pest Control', amount: 250.00, currency: 'QAR', status: 'Pending', paymentMethod: 'Cash', paidAt: null, createdAt: '2026-01-13T12:00:00' },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleViewReceipt = async (payment) => {
        setSelectedPayment(payment);
        setShowModal(true);
    };

    const handleDownloadReceipt = (id) => {
        alert(`Downloading receipt for Payment #${id}...`);
    };

    return (
        <div className="content">
            <div className="card">
                <div className="card__header justify-between">
                    <h2 className="card__title">Financial Transactions</h2>
                    <div className="flex gap-2">
                        <button className="btn btn-outline btn-sm">
                            <i className="fas fa-file-export mr-2"></i> Export CSV
                        </button>
                    </div>
                </div>
                <div className="card__body">
                    <div className="search-container mb-4">
                        <i className="fas fa-search search-icon"></i>
                        <input type="text" className="search-input" placeholder="Search by reference or customer..." />
                    </div>

                    {loading ? (
                        <div className="loading-state">Loading transactions...</div>
                    ) : (
                        <div className="table-responsive">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Ref #</th>
                                        <th>Date</th>
                                        <th>Customer</th>
                                        <th>Service</th>
                                        <th>Amount</th>
                                        <th>Method</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {payments.map((p) => (
                                        <tr key={p.id}>
                                            <td><strong>{p.bookingReference}</strong></td>
                                            <td>{new Date(p.createdAt).toLocaleDateString()}</td>
                                            <td>{p.customerName}</td>
                                            <td>{p.serviceName}</td>
                                            <td><strong>{p.amount.toFixed(2)} {p.currency}</strong></td>
                                            <td>
                                                <span className="flex items-center gap-1">
                                                    <i className={p.paymentMethod === 'Credit Card' ? 'far fa-credit-card' : p.paymentMethod === 'Apple Pay' ? 'fab fa-apple-pay' : 'fas fa-money-bill-wave'}></i>
                                                    {p.paymentMethod}
                                                </span>
                                            </td>
                                            <td>
                                                <span className={`badge badge-${p.status === 'Succeeded' ? 'success' : 'warning'}`}>
                                                    {p.status}
                                                </span>
                                            </td>
                                            <td>
                                                <button
                                                    className="btn btn-sm btn-outline ripple"
                                                    onClick={() => handleViewReceipt(p)}
                                                >
                                                    View Receipt
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {/* Receipt Modal */}
            {showModal && selectedPayment && (
                <div className="modal-overlay active">
                    <div className="modal active receipt-modal">
                        <div className="modal__header">
                            <h2>Transaction Receipt</h2>
                            <button className="modal__close" onClick={() => setShowModal(false)}>&times;</button>
                        </div>
                        <div className="modal__body">
                            <div className="receipt-content">
                                <div className="receipt-header">
                                    <div className="receipt-logo">
                                        <i className="fas fa-bolt"></i> DOTECH
                                    </div>
                                    <div className="receipt-meta">
                                        <p>Receipt #: REC-{selectedPayment.id}</p>
                                        <p>Date: {new Date(selectedPayment.paidAt || selectedPayment.createdAt).toLocaleString()}</p>
                                    </div>
                                </div>

                                <div className="receipt-section">
                                    <h3>Billed To:</h3>
                                    <p><strong>{selectedPayment.customerName}</strong></p>
                                    <p>Booking Reference: {selectedPayment.bookingReference}</p>
                                </div>

                                <div className="receipt-items">
                                    <table className="receipt-table">
                                        <thead>
                                            <tr>
                                                <th>Description</th>
                                                <th className="text-right">Amount</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>{selectedPayment.serviceName}</td>
                                                <td className="text-right">{selectedPayment.amount.toFixed(2)} {selectedPayment.currency}</td>
                                            </tr>
                                            <tr className="subtotal">
                                                <td>Subtotal</td>
                                                <td className="text-right">{selectedPayment.amount.toFixed(2)} {selectedPayment.currency}</td>
                                            </tr>
                                            <tr className="tax">
                                                <td>VAT (0%)</td>
                                                <td className="text-right">0.00 {selectedPayment.currency}</td>
                                            </tr>
                                            <tr className="total">
                                                <td><strong>Total</strong></td>
                                                <td className="text-right"><strong>{selectedPayment.amount.toFixed(2)} {selectedPayment.currency}</strong></td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>

                                <div className="receipt-footer">
                                    <p>Payment Method: {selectedPayment.paymentMethod}</p>
                                    <p>Status: {selectedPayment.status}</p>
                                    <div className="receipt-note">
                                        Thank you for using DOTECH. For support, please contact support@dotech.qa
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="modal__footer">
                            <button className="btn btn-outline" onClick={() => setShowModal(false)}>Close</button>
                            <button className="btn btn-primary" onClick={() => handleDownloadReceipt(selectedPayment.id)}>
                                <i className="fas fa-download mr-2"></i> Download PDF
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                .receipt-modal { max-width: 500px; }
                .receipt-content { padding: 20px; border: 1px solid #E2E8F0; border-radius: 8px; background: white; }
                .receipt-header { display: flex; justify-content: space-between; border-bottom: 2px solid #F1F5F9; padding-bottom: 20px; margin-bottom: 20px; }
                .receipt-logo { font-size: 24px; font-weight: 800; color: #14649C; display: flex; align-items: center; gap: 8px; }
                .receipt-meta p { margin: 0; font-size: 12px; color: #64748B; text-align: right; }
                .receipt-section h3 { font-size: 14px; text-transform: uppercase; color: #64748B; margin-bottom: 8px; }
                .receipt-section p { margin: 0; font-size: 14px; }
                .receipt-items { margin-top: 30px; }
                .receipt-table { width: 100%; border-collapse: collapse; }
                .receipt-table th { text-align: left; border-bottom: 1px solid #E2E8F0; padding-bottom: 10px; font-size: 14px; }
                .receipt-table td { padding: 12px 0; font-size: 14px; }
                .receipt-table .subtotal td { border-top: 1px solid #F1F5F9; padding-top: 20px; }
                .receipt-table .total td { border-top: 2px solid #14649C; padding-top: 10px; font-size: 16px; }
                .text-right { text-align: right; }
                .receipt-footer { margin-top: 30px; border-top: 1px solid #F1F5F9; padding-top: 20px; }
                .receipt-footer p { margin: 0 0 5px; font-size: 12px; color: #64748B; }
                .receipt-note { margin-top: 20px; text-align: center; font-size: 11px; color: #94A3B8; font-style: italic; }
            `}</style>
        </div>
    );
}

export default Payments;
