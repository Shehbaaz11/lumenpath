import { useState } from 'react';
import { useData } from '../context/DataContext';
import SearchBar from '../components/common/SearchBar';
import Modal from '../components/common/Modal';
import { getStatusBadgeClass } from '../utils/helpers';

function Suppliers() {
    const { suppliers, addSupplier, updateSupplier, deleteSupplier } = useData();
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [editingSupplier, setEditingSupplier] = useState(null);
    const [deleteId, setDeleteId] = useState(null);
    const [formData, setFormData] = useState({
        company: '',
        contact: '',
        email: '',
        phone: '',
        services: '',
        address: '',
        status: 'Active'
    });

    const filteredSuppliers = suppliers.filter(supplier =>
        supplier.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        supplier.contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
        supplier.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleAdd = () => {
        setEditingSupplier(null);
        setFormData({ company: '', contact: '', email: '', phone: '', services: '', address: '', status: 'Active' });
        setIsModalOpen(true);
    };

    const handleEdit = (supplier) => {
        setEditingSupplier(supplier);
        setFormData(supplier);
        setIsModalOpen(true);
    };

    const handleDelete = (id) => {
        setDeleteId(id);
        setIsDeleteModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingSupplier) {
            updateSupplier(editingSupplier.id, formData);
        } else {
            addSupplier(formData);
        }
        setIsModalOpen(false);
    };

    const confirmDelete = () => {
        deleteSupplier(deleteId);
        setIsDeleteModalOpen(false);
    };

    return (
        <>
            <div className="content">
                <div className="card">
                    <div className="card__header">
                        <h2 className="card__title">All Suppliers</h2>
                        <button className="btn btn-success" onClick={handleAdd}>
                            <i className="fas fa-truck"></i> Add Supplier
                        </button>
                    </div>
                    <div className="card__body">
                        <SearchBar
                            value={searchTerm}
                            onChange={setSearchTerm}
                            placeholder="Search by company, contact, or email..."
                        />

                        <div className="table-container">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Company</th>
                                        <th>Contact Person</th>
                                        <th>Email</th>
                                        <th>Services</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredSuppliers.map(supplier => (
                                        <tr key={supplier.id}>
                                            <td>{supplier.id}</td>
                                            <td>{supplier.company}</td>
                                            <td>{supplier.contact}</td>
                                            <td>{supplier.email}</td>
                                            <td><span className="badge badge-info">{supplier.services}</span></td>
                                            <td>
                                                <span className={`badge ${getStatusBadgeClass(supplier.status)}`}>
                                                    {supplier.status}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="action-buttons">
                                                    <button className="action-btn edit" onClick={() => handleEdit(supplier)}>
                                                        <i className="fas fa-edit"></i>
                                                    </button>
                                                    <button className="action-btn delete" onClick={() => handleDelete(supplier.id)}>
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
                onClose={() => setIsModalOpen(false)}
                title={editingSupplier ? 'Edit Supplier' : 'Add Supplier'}
                footer={
                    <>
                        <button className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
                        <button className="btn btn-success" onClick={handleSubmit}>Save Supplier</button>
                    </>
                }
            >
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label required">Company Name</label>
                        <input type="text" className="form-control" value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })} required />
                    </div>
                    <div className="form-group">
                        <label className="form-label required">Contact Person</label>
                        <input type="text" className="form-control" value={formData.contact}
                            onChange={(e) => setFormData({ ...formData, contact: e.target.value })} required />
                    </div>
                    <div className="form-group">
                        <label className="form-label required">Email</label>
                        <input type="email" className="form-control" value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                    </div>
                    <div className="form-group">
                        <label className="form-label required">Phone</label>
                        <input type="tel" className="form-control" value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />
                    </div>
                    <div className="form-group">
                        <label className="form-label required">Service Category</label>
                        <select className="form-control" value={formData.services}
                            onChange={(e) => setFormData({ ...formData, services: e.target.value })} required>
                            <option value="">Select Service</option>
                            <option value="Cleaning">Cleaning</option>
                            <option value="Pest Control">Pest Control</option>
                            <option value="AC Services">AC Services</option>
                            <option value="Laundry">Laundry</option>
                            <option value="Plumbing">Plumbing</option>
                            <option value="Electrical">Electrical</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Address</label>
                        <textarea className="form-control" value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })} rows="3" />
                    </div>
                    <div className="form-group">
                        <label className="form-label required">Status</label>
                        <select className="form-control" value={formData.status}
                            onChange={(e) => setFormData({ ...formData, status: e.target.value })} required>
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>
                    </div>
                </form>
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                title="Confirm Delete"
                footer={
                    <>
                        <button className="btn btn-outline" onClick={() => setIsDeleteModalOpen(false)}>Cancel</button>
                        <button className="btn btn-danger" onClick={confirmDelete}>Delete</button>
                    </>
                }
            >
                <p>Are you sure you want to delete this supplier? This action cannot be undone.</p>
            </Modal>
        </>
    );
}

export default Suppliers;
