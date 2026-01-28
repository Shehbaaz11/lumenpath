import { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import SearchBar from '../components/common/SearchBar';
import Modal from '../components/common/Modal';
import { getStatusBadgeClass } from '../utils/helpers';

function Customers() {
    const { customers, addCustomer, updateCustomer, deleteCustomer, loading, error, refreshData } = useData();
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [editingCustomer, setEditingCustomer] = useState(null);
    const [deleteId, setDeleteId] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formError, setFormError] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        status: 'Active'
    });

    const filteredCustomers = customers.filter(customer =>
        customer.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.phone?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleAdd = () => {
        setEditingCustomer(null);
        setFormData({ name: '', email: '', phone: '', address: '', status: 'Active' });
        setFormError('');
        setIsModalOpen(true);
    };

    const handleEdit = (customer) => {
        setEditingCustomer(customer);
        setFormData({
            name: customer.name || '',
            email: customer.email || '',
            phone: customer.phone || '',
            address: customer.address || '',
            status: customer.status || 'Active'
        });
        setFormError('');
        setIsModalOpen(true);
    };

    const handleDelete = (id) => {
        setDeleteId(id);
        setIsDeleteModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormError('');
        setIsSubmitting(true);

        try {
            if (editingCustomer) {
                await updateCustomer(editingCustomer.id, formData);
            } else {
                await addCustomer(formData);
            }
            setIsModalOpen(false);
        } catch (err) {
            setFormError(err.message || 'An error occurred. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const confirmDelete = async () => {
        setIsSubmitting(true);
        try {
            await deleteCustomer(deleteId);
            setIsDeleteModalOpen(false);
        } catch (err) {
            console.error('Delete error:', err);
        } finally {
            setIsSubmitting(false);
        }
    };

    // Loading state
    if (loading) {
        return (
            <>
                <div className="content">
                    <div className="card">
                        <div className="card__body" style={{ textAlign: 'center', padding: '60px 20px' }}>
                            <div className="loading-spinner"></div>
                            <p style={{ marginTop: '16px', color: '#666' }}>Loading customers...</p>
                        </div>
                    </div>
                </div>
            </>
        );
    }

    // Error state
    if (error) {
        return (
            <>
                <div className="content">
                    <div className="card">
                        <div className="card__body" style={{ textAlign: 'center', padding: '60px 20px' }}>
                            <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚠️</div>
                            <h3 style={{ color: '#e74c3c', marginBottom: '8px' }}>Error Loading Data</h3>
                            <p style={{ color: '#666', marginBottom: '24px' }}>{error}</p>
                            <button className="btn btn-primary" onClick={refreshData}>
                                <i className="fas fa-sync-alt"></i> Try Again
                            </button>
                        </div>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <div className="content">
                <div className="card">
                    <div className="card__header">
                        <h2 className="card__title">
                            All Customers
                            <span style={{
                                fontSize: '14px',
                                fontWeight: 'normal',
                                color: '#888',
                                marginLeft: '8px'
                            }}>
                                ({customers.length} total)
                            </span>
                        </h2>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <button className="btn btn-outline" onClick={refreshData}>
                                <i className="fas fa-sync-alt"></i> Refresh
                            </button>
                            <button className="btn btn-primary" onClick={handleAdd}>
                                <i className="fas fa-user-plus"></i> Add Customer
                            </button>
                        </div>
                    </div>
                    <div className="card__body">
                        <SearchBar
                            value={searchTerm}
                            onChange={setSearchTerm}
                            placeholder="Search by name, email, or phone..."
                        />

                        {filteredCustomers.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                                {customers.length === 0 ? (
                                    <>
                                        <div style={{ fontSize: '48px', marginBottom: '16px' }}>👥</div>
                                        <h3 style={{ color: '#333', marginBottom: '8px' }}>No Customers Yet</h3>
                                        <p style={{ color: '#666', marginBottom: '24px' }}>
                                            Get started by adding your first customer
                                        </p>
                                        <button className="btn btn-primary" onClick={handleAdd}>
                                            <i className="fas fa-user-plus"></i> Add First Customer
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
                                        <h3 style={{ color: '#333', marginBottom: '8px' }}>No Results Found</h3>
                                        <p style={{ color: '#666' }}>
                                            No customers match "{searchTerm}"
                                        </p>
                                    </>
                                )}
                            </div>
                        ) : (
                            <div className="table-container">
                                <table className="data-table">
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Name</th>
                                            <th>Email</th>
                                            <th>Phone</th>
                                            <th>Address</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredCustomers.map(customer => (
                                            <tr key={customer.id}>
                                                <td><strong>#{customer.id}</strong></td>
                                                <td>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                        <div style={{
                                                            width: '36px',
                                                            height: '36px',
                                                            borderRadius: '50%',
                                                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'center',
                                                            color: 'white',
                                                            fontWeight: 'bold',
                                                            fontSize: '14px'
                                                        }}>
                                                            {customer.name?.charAt(0)?.toUpperCase() || '?'}
                                                        </div>
                                                        <span>{customer.name}</span>
                                                    </div>
                                                </td>
                                                <td>
                                                    <a href={`mailto:${customer.email}`} style={{ color: '#007bff', textDecoration: 'none' }}>
                                                        {customer.email}
                                                    </a>
                                                </td>
                                                <td>
                                                    <a href={`tel:${customer.phone}`} style={{ color: '#007bff', textDecoration: 'none' }}>
                                                        {customer.phone}
                                                    </a>
                                                </td>
                                                <td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                    {customer.address || '-'}
                                                </td>
                                                <td>
                                                    <span className={`badge ${getStatusBadgeClass(customer.status)}`}>
                                                        {customer.status}
                                                    </span>
                                                </td>
                                                <td>
                                                    <div className="action-buttons">
                                                        <button
                                                            className="action-btn edit"
                                                            onClick={() => handleEdit(customer)}
                                                            title="Edit Customer"
                                                        >
                                                            <i className="fas fa-edit"></i>
                                                        </button>
                                                        <button
                                                            className="action-btn delete"
                                                            onClick={() => handleDelete(customer.id)}
                                                            title="Delete Customer"
                                                        >
                                                            <i className="fas fa-trash"></i>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Add/Edit Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => !isSubmitting && setIsModalOpen(false)}
                title={editingCustomer ? 'Edit Customer' : 'Add New Customer'}
                footer={
                    <>
                        <button
                            className="btn btn-outline"
                            onClick={() => setIsModalOpen(false)}
                            disabled={isSubmitting}
                        >
                            Cancel
                        </button>
                        <button
                            className="btn btn-primary"
                            onClick={handleSubmit}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <span className="spinner-small"></span> Saving...
                                </>
                            ) : (
                                <>
                                    <i className="fas fa-save"></i> {editingCustomer ? 'Update' : 'Save'} Customer
                                </>
                            )}
                        </button>
                    </>
                }
            >
                {formError && (
                    <div style={{
                        background: '#fee2e2',
                        border: '1px solid #ef4444',
                        color: '#dc2626',
                        padding: '12px 16px',
                        borderRadius: '8px',
                        marginBottom: '16px'
                    }}>
                        <i className="fas fa-exclamation-circle"></i> {formError}
                    </div>
                )}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label required">Full Name</label>
                        <input
                            type="text"
                            className="form-control"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Enter customer's full name"
                            required
                            disabled={isSubmitting}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label required">Email</label>
                        <input
                            type="email"
                            className="form-control"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="customer@example.com"
                            required
                            disabled={isSubmitting}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label required">Phone</label>
                        <input
                            type="tel"
                            className="form-control"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+974 XXXX XXXX"
                            required
                            disabled={isSubmitting}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Address</label>
                        <textarea
                            className="form-control"
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            placeholder="Enter customer's address"
                            rows="3"
                            disabled={isSubmitting}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label required">Status</label>
                        <select
                            className="form-control"
                            value={formData.status}
                            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                            required
                            disabled={isSubmitting}
                        >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>
                    </div>
                </form>
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={isDeleteModalOpen}
                onClose={() => !isSubmitting && setIsDeleteModalOpen(false)}
                title="Confirm Delete"
                footer={
                    <>
                        <button
                            className="btn btn-outline"
                            onClick={() => setIsDeleteModalOpen(false)}
                            disabled={isSubmitting}
                        >
                            Cancel
                        </button>
                        <button
                            className="btn btn-danger"
                            onClick={confirmDelete}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <span className="spinner-small"></span> Deleting...
                                </>
                            ) : (
                                <>
                                    <i className="fas fa-trash"></i> Delete Customer
                                </>
                            )}
                        </button>
                    </>
                }
            >
                <div style={{ textAlign: 'center', padding: '20px' }}>
                    <div style={{ fontSize: '48px', marginBottom: '16px' }}>🗑️</div>
                    <p style={{ fontSize: '16px', color: '#333' }}>
                        Are you sure you want to delete this customer?
                    </p>
                    <p style={{ color: '#666', fontSize: '14px' }}>
                        This action cannot be undone.
                    </p>
                </div>
            </Modal>

            <style>{`
                .loading-spinner {
                    width: 40px;
                    height: 40px;
                    border: 4px solid #f3f3f3;
                    border-top: 4px solid #007bff;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                    margin: 0 auto;
                }
                .spinner-small {
                    display: inline-block;
                    width: 14px;
                    height: 14px;
                    border: 2px solid rgba(255,255,255,0.3);
                    border-top: 2px solid white;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                    margin-right: 6px;
                }
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `}</style>
        </>
    );
}

export default Customers;
