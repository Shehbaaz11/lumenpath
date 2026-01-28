import { useState } from 'react';
import { useData } from '../context/DataContext';
import SearchBar from '../components/common/SearchBar';
import Modal from '../components/common/Modal';
import { getStatusBadgeClass, getRoleBadgeClass } from '../utils/helpers';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5251/api';

function Users() {
    const { users, addUser, updateUser, deleteUser, loading, error, refreshData } = useData();
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [deleteId, setDeleteId] = useState(null);
    const [selectedUserId, setSelectedUserId] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formError, setFormError] = useState('');
    const [passwordFormData, setPasswordFormData] = useState({ password: '', confirmPassword: '' });
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        role: '',
        status: 'Active',
        password: ''
    });

    const filteredUsers = users.filter(user =>
        user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.role?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleAdd = () => {
        setEditingUser(null);
        setFormData({ name: '', email: '', role: '', status: 'Active', password: '' });
        setFormError('');
        setIsModalOpen(true);
    };

    const handleEdit = (user) => {
        setEditingUser(user);
        setFormData({
            name: user.name || '',
            email: user.email || '',
            role: user.role || '',
            status: user.status || 'Active',
            password: ''
        });
        setFormError('');
        setIsModalOpen(true);
    };

    const handleDelete = (id) => {
        setDeleteId(id);
        setIsDeleteModalOpen(true);
    };

    const handleResetPassword = (user) => {
        setSelectedUserId(user.id);
        setPasswordFormData({ password: '', confirmPassword: '' });
        setFormError('');
        setIsPasswordModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormError('');
        setIsSubmitting(true);

        try {
            if (editingUser) {
                const { password, ...updateData } = formData;
                await updateUser(editingUser.id, updateData);
            } else {
                // Validate password for new user
                if (!formData.password || formData.password.length < 6) {
                    setFormError('Password must be at least 6 characters');
                    setIsSubmitting(false);
                    return;
                }
                await addUser(formData);
            }
            setIsModalOpen(false);
            refreshData();
        } catch (err) {
            setFormError(err.message || 'An error occurred. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const confirmDelete = async () => {
        setIsSubmitting(true);
        try {
            await deleteUser(deleteId);
            setIsDeleteModalOpen(false);
        } catch (err) {
            console.error('Delete error:', err);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleResetPasswordSubmit = async () => {
        if (passwordFormData.password !== passwordFormData.confirmPassword) {
            setFormError('Passwords do not match');
            return;
        }
        if (passwordFormData.password.length < 6) {
            setFormError('Password must be at least 6 characters');
            return;
        }

        setIsSubmitting(true);
        setFormError('');

        try {
            const response = await fetch(`${API_BASE_URL}/SystemUsers/${selectedUserId}/reset-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ newPassword: passwordFormData.password })
            });

            const data = await response.json();
            if (data.success) {
                setIsPasswordModalOpen(false);
                alert('Password reset successfully!');
            } else {
                setFormError(data.message || 'Failed to reset password');
            }
        } catch (err) {
            setFormError('Error resetting password');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleCreateLogin = async (user) => {
        const password = prompt('Enter password for ' + user.email + ' (min 6 chars, needs uppercase, lowercase, number, special char):');
        if (!password) return;

        try {
            const response = await fetch(`${API_BASE_URL}/SystemUsers/${user.id}/create-login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password })
            });

            const data = await response.json();
            if (data.success) {
                alert('Login credentials created successfully!');
                refreshData();
            } else {
                alert('Error: ' + (data.message || data.errors?.join(', ')));
            }
        } catch (err) {
            alert('Error creating login credentials');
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
                            <p style={{ marginTop: '16px', color: '#666' }}>Loading users...</p>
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
                            All System Users
                            <span style={{ fontSize: '14px', fontWeight: 'normal', color: '#888', marginLeft: '8px' }}>
                                ({users.length} total)
                            </span>
                        </h2>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <button className="btn btn-outline" onClick={refreshData}>
                                <i className="fas fa-sync-alt"></i> Refresh
                            </button>
                            <button className="btn btn-primary" onClick={handleAdd}>
                                <i className="fas fa-user-plus"></i> Add User
                            </button>
                        </div>
                    </div>
                    <div className="card__body">
                        <SearchBar
                            value={searchTerm}
                            onChange={setSearchTerm}
                            placeholder="Search by name, email, or role..."
                        />

                        <div className="table-container">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Role</th>
                                        <th>Login</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredUsers.map(user => (
                                        <tr key={user.id}>
                                            <td><strong>#{user.id}</strong></td>
                                            <td>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                    <div style={{
                                                        width: '36px',
                                                        height: '36px',
                                                        borderRadius: '50%',
                                                        background: user.role === 'Super Admin'
                                                            ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                                                            : user.role === 'Admin'
                                                                ? 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)'
                                                                : 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        color: 'white',
                                                        fontWeight: 'bold',
                                                        fontSize: '14px'
                                                    }}>
                                                        {user.name?.charAt(0)?.toUpperCase() || '?'}
                                                    </div>
                                                    <span>{user.name}</span>
                                                </div>
                                            </td>
                                            <td>
                                                <a href={`mailto:${user.email}`} style={{ color: '#007bff', textDecoration: 'none' }}>
                                                    {user.email}
                                                </a>
                                            </td>
                                            <td>
                                                <span className={`badge ${getRoleBadgeClass(user.role)}`}>
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td>
                                                {user.hasLoginCredentials ? (
                                                    <span className="badge badge-success" title="Can login to admin panel">
                                                        <i className="fas fa-check"></i> Active
                                                    </span>
                                                ) : (
                                                    <button
                                                        className="btn btn-sm btn-outline"
                                                        onClick={() => handleCreateLogin(user)}
                                                        title="Create login credentials"
                                                        style={{ fontSize: '11px', padding: '4px 8px' }}
                                                    >
                                                        <i className="fas fa-key"></i> Create Login
                                                    </button>
                                                )}
                                            </td>
                                            <td>
                                                <span className={`badge ${getStatusBadgeClass(user.status)}`}>
                                                    {user.status}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="action-buttons">
                                                    <button
                                                        className="action-btn edit"
                                                        onClick={() => handleEdit(user)}
                                                        title="Edit User"
                                                    >
                                                        <i className="fas fa-edit"></i>
                                                    </button>
                                                    {user.hasLoginCredentials && (
                                                        <button
                                                            className="action-btn"
                                                            onClick={() => handleResetPassword(user)}
                                                            title="Reset Password"
                                                            style={{ background: '#f39c12', color: 'white' }}
                                                        >
                                                            <i className="fas fa-key"></i>
                                                        </button>
                                                    )}
                                                    <button
                                                        className="action-btn delete"
                                                        onClick={() => handleDelete(user.id)}
                                                        title="Delete User"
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
                    </div>
                </div>
            </div>

            {/* Add/Edit Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => !isSubmitting && setIsModalOpen(false)}
                title={editingUser ? 'Edit System User' : 'Add System User'}
                footer={
                    <>
                        <button className="btn btn-outline" onClick={() => setIsModalOpen(false)} disabled={isSubmitting}>
                            Cancel
                        </button>
                        <button className="btn btn-primary" onClick={handleSubmit} disabled={isSubmitting}>
                            {isSubmitting ? 'Saving...' : (editingUser ? 'Update User' : 'Create User')}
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
                            placeholder="Enter full name"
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
                            placeholder="user@dotech.qa"
                            required
                            disabled={isSubmitting}
                        />
                    </div>
                    {!editingUser && (
                        <div className="form-group">
                            <label className="form-label required">Password</label>
                            <input
                                type="password"
                                className="form-control"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                placeholder="Min 6 chars, uppercase, lowercase, number, special char"
                                required
                                disabled={isSubmitting}
                            />
                            <small style={{ color: '#666', fontSize: '12px' }}>
                                Password requirements: Min 6 characters, uppercase, lowercase, number, special character
                            </small>
                        </div>
                    )}
                    <div className="form-group">
                        <label className="form-label required">Role</label>
                        <select
                            className="form-control"
                            value={formData.role}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                            required
                            disabled={isSubmitting}
                        >
                            <option value="">Select Role</option>
                            <option value="Super Admin">Super Admin</option>
                            <option value="Admin">Admin</option>
                            <option value="Manager">Manager</option>
                            <option value="Support">Support</option>
                        </select>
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

            {/* Reset Password Modal */}
            <Modal
                isOpen={isPasswordModalOpen}
                onClose={() => !isSubmitting && setIsPasswordModalOpen(false)}
                title="Reset Password"
                footer={
                    <>
                        <button className="btn btn-outline" onClick={() => setIsPasswordModalOpen(false)} disabled={isSubmitting}>
                            Cancel
                        </button>
                        <button className="btn btn-primary" onClick={handleResetPasswordSubmit} disabled={isSubmitting}>
                            {isSubmitting ? 'Resetting...' : 'Reset Password'}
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
                <div className="form-group">
                    <label className="form-label required">New Password</label>
                    <input
                        type="password"
                        className="form-control"
                        value={passwordFormData.password}
                        onChange={(e) => setPasswordFormData({ ...passwordFormData, password: e.target.value })}
                        placeholder="Enter new password"
                        required
                        disabled={isSubmitting}
                    />
                </div>
                <div className="form-group">
                    <label className="form-label required">Confirm Password</label>
                    <input
                        type="password"
                        className="form-control"
                        value={passwordFormData.confirmPassword}
                        onChange={(e) => setPasswordFormData({ ...passwordFormData, confirmPassword: e.target.value })}
                        placeholder="Confirm new password"
                        required
                        disabled={isSubmitting}
                    />
                </div>
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={isDeleteModalOpen}
                onClose={() => !isSubmitting && setIsDeleteModalOpen(false)}
                title="Confirm Delete"
                footer={
                    <>
                        <button className="btn btn-outline" onClick={() => setIsDeleteModalOpen(false)} disabled={isSubmitting}>
                            Cancel
                        </button>
                        <button className="btn btn-danger" onClick={confirmDelete} disabled={isSubmitting}>
                            {isSubmitting ? 'Deleting...' : 'Delete User'}
                        </button>
                    </>
                }
            >
                <div style={{ textAlign: 'center', padding: '20px' }}>
                    <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚠️</div>
                    <p style={{ fontSize: '16px', color: '#333' }}>
                        Are you sure you want to delete this user?
                    </p>
                    <p style={{ color: '#666', fontSize: '14px' }}>
                        This will also remove their login credentials. This action cannot be undone.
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
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                .btn-sm {
                    font-size: 12px;
                    padding: 4px 8px;
                }
            `}</style>
        </>
    );
}

export default Users;
