// import { useState, useEffect } from 'react';

// const API_BASE_URL = 'http://localhost:5251/api';

// function Categories() {
//     const [categories, setCategories] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [showModal, setShowModal] = useState(false);
//     const [editingCategory, setEditingCategory] = useState(null);
//     const [formData, setFormData] = useState({ name: '', description: '', displayOrder: 0, isActive: true });

//     useEffect(() => {
//         fetchCategories();
//     }, []);

//     const fetchCategories = async () => {
//         try {
//             const response = await fetch(`${API_BASE_URL}/Categories`);
//             const data = await response.json();
//             setCategories(data);
//         } catch (error) {
//             console.error('Error fetching categories:', error);
//             // Fallback
//             setCategories([
//                 { id: 1, name: 'Cleaning', description: 'Home and Office Cleaning', displayOrder: 1, isActive: true },
//                 { id: 2, name: 'AC Services', description: 'Repair and Maintenance', displayOrder: 2, isActive: true },
//             ]);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleOpenModal = (category = null) => {
//         if (category) {
//             setEditingCategory(category);
//             setFormData({ ...category });
//         } else {
//             setEditingCategory(null);
//             setFormData({ name: '', description: '', displayOrder: categories.length + 1, isActive: true });
//         }
//         setShowModal(true);
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         const method = editingCategory ? 'PUT' : 'POST';
//         const url = editingCategory
//             ? `${API_BASE_URL}/Categories/${editingCategory.id}`
//             : `${API_BASE_URL}/Categories`;

//         try {
//             await fetch(url, {
//                 method,
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify(formData)
//             });
//             setShowModal(false);
//             fetchCategories();
//         } catch (error) {
//             console.error('Error saving category:', error);
//         }
//     };

//     const handleDelete = async (id) => {
//         if (!window.confirm('Are you sure you want to delete this category?')) return;
//         try {
//             await fetch(`${API_BASE_URL}/Categories/${id}`, { method: 'DELETE' });
//             fetchCategories();
//         } catch (error) {
//             console.error('Error deleting category:', error);
//         }
//     };

//     return (
//         <div className="content">
//             <div className="card">
//                 <div className="card__header justify-between">
//                     <h2 className="card__title">Service Categories Master</h2>
//                     <button className="btn btn-primary btn-sm" onClick={() => handleOpenModal()}>
//                         <i className="fas fa-plus mr-2"></i> Add Category
//                     </button>
//                 </div>
//                 <div className="card__body">
//                     {loading ? (
//                         <div className="loading-state">Loading categories...</div>
//                     ) : (
//                         <div className="table-responsive">
//                             <table className="data-table">
//                                 <thead>
//                                     <tr>
//                                         <th>Order</th>
//                                         <th>Name</th>
//                                         <th>Description</th>
//                                         <th>Status</th>
//                                         <th>Actions</th>
//                                     </tr>
//                                 </thead>
//                                 <tbody>
//                                     {categories.map((cat) => (
//                                         <tr key={cat.id}>
//                                             <td>{cat.displayOrder}</td>
//                                             <td><strong>{cat.name}</strong></td>
//                                             <td>{cat.description || '-'}</td>
//                                             <td>
//                                                 <span className={`badge badge-${cat.isActive ? 'success' : 'danger'}`}>
//                                                     {cat.isActive ? 'Active' : 'Inactive'}
//                                                 </span>
//                                             </td>
//                                             <td>
//                                                 <div className="flex gap-2">
//                                                     <button className="btn btn-icon btn-outline btn-sm" onClick={() => handleOpenModal(cat)}>
//                                                         <i className="fas fa-edit"></i>
//                                                     </button>
//                                                     <button className="btn btn-icon btn-outline btn-danger btn-sm" onClick={() => handleDelete(cat.id)}>
//                                                         <i className="fas fa-trash"></i>
//                                                     </button>
//                                                 </div>
//                                             </td>
//                                         </tr>
//                                     ))}
//                                 </tbody>
//                             </table>
//                         </div>
//                     )}
//                 </div>
//             </div>

//             {showModal && (
//                 <div className="modal-overlay active">
//                     <div className="modal active">
//                         <div className="modal__header">
//                             <h2>{editingCategory ? 'Edit Category' : 'Add New Category'}</h2>
//                             <button className="modal__close" onClick={() => setShowModal(false)}>&times;</button>
//                         </div>
//                         <form onSubmit={handleSubmit}>
//                             <div className="modal__body">
//                                 <div className="form-group mb-4">
//                                     <label className="form-label">Category Name</label>
//                                     <input
//                                         type="text"
//                                         className="form-input"
//                                         required
//                                         value={formData.name}
//                                         onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                                     />
//                                 </div>
//                                 <div className="form-group mb-4">
//                                     <label className="form-label">Description</label>
//                                     <textarea
//                                         className="form-input"
//                                         rows="3"
//                                         value={formData.description}
//                                         onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//                                     ></textarea>
//                                 </div>
//                                 <div className="form-row mb-4">
//                                     <div className="form-group flex-1">
//                                         <label className="form-label">Display Order</label>
//                                         <input
//                                             type="number"
//                                             className="form-input"
//                                             value={formData.displayOrder}
//                                             onChange={(e) => setFormData({ ...formData, displayOrder: parseInt(e.target.value) })}
//                                         />
//                                     </div>
//                                     <div className="form-group p-4 flex items-center gap-2">
//                                         <input
//                                             type="checkbox"
//                                             id="isActive"
//                                             checked={formData.isActive}
//                                             onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
//                                         />
//                                         <label htmlFor="isActive" className="cursor-pointer">Active Status</label>
//                                     </div>
//                                 </div>
//                             </div>
//                             <div className="modal__footer">
//                                 <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
//                                 <button type="submit" className="btn btn-primary">
//                                     {editingCategory ? 'Update Category' : 'Create Category'}
//                                 </button>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// }

// export default Categories;

import { useState, useEffect } from 'react';

const API_BASE_URL = 'http://localhost:5251/api';

// HR Approved List for the dropdown
const HR_CATEGORIES = [
    "Residential Cleaning",
    "Commercial Cleaning",
    "Specialized Cleaning",
    "Surface & Area-Specific Cleaning",
    "Laundry & Fabric Care",
    "Outdoor & Exterior Cleaning",
    "Appliance Cleaning",
    "Health & Safety Focused",
    "Add-On Services (Upsells)"
];

function Categories() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const [formData, setFormData] = useState({ 
        name: HR_CATEGORIES[0], 
        description: '', 
        displayOrder: 0, 
        isActive: true 
    });

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/Categories`);
            const data = await response.json();
            setCategories(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error fetching categories:', error);
            setCategories([]);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (category = null) => {
        if (category) {
            setEditingCategory(category);
            setFormData({ ...category });
        } else {
            setEditingCategory(null);
            setFormData({ 
                name: HR_CATEGORIES[0], 
                description: '', 
                displayOrder: categories.length + 1, 
                isActive: true 
            });
        }
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const method = editingCategory ? 'PUT' : 'POST';
        const url = editingCategory
            ? `${API_BASE_URL}/Categories/${editingCategory.id}`
            : `${API_BASE_URL}/Categories`;

        try {
            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    id: editingCategory ? editingCategory.id : 0
                })
            });

            if (response.ok) {
                setShowModal(false);
                fetchCategories();
            } else {
                alert("Failed to save category.");
            }
        } catch (error) {
            console.error('Error saving category:', error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this category?')) return;
        try {
            await fetch(`${API_BASE_URL}/Categories/${id}`, { method: 'DELETE' });
            fetchCategories();
        } catch (error) {
            console.error('Error deleting category:', error);
        }
    };

    return (
        <div className="content">
            <div className="card">
                <div className="card__header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2 className="card__title">Service Categories Master</h2>
                    <button className="btn btn-primary btn-sm" onClick={() => handleOpenModal()}>
                        <i className="fas fa-plus mr-2"></i> Add HR Category
                    </button>
                </div>
                <div className="card__body">
                    {loading ? (
                        <div className="loading-state">Loading categories...</div>
                    ) : (
                        <div className="table-responsive">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Order</th>
                                        <th>Name</th>
                                        <th>Description</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {categories.map((cat) => (
                                        <tr key={cat.id}>
                                            <td>{cat.displayOrder}</td>
                                            <td><strong>{cat.name}</strong></td>
                                            <td>{cat.description || '-'}</td>
                                            <td>
                                                <span className={`badge badge-${cat.isActive ? 'success' : 'danger'}`}>
                                                    {cat.isActive ? 'Active' : 'Inactive'}
                                                </span>
                                            </td>
                                            <td>
                                                <div style={{ display: 'flex', gap: '8px' }}>
                                                    <button className="btn btn-icon btn-sm" onClick={() => handleOpenModal(cat)}>
                                                        <i className="fas fa-edit"></i>
                                                    </button>
                                                    <button className="btn btn-icon btn-danger btn-sm" onClick={() => handleDelete(cat.id)}>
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

            {showModal && (
                <div className="modal-overlay active" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
                    <div className="modal active" style={{ background: 'white', padding: '20px', borderRadius: '8px', width: '500px' }}>
                        <div className="modal__header" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                            <h2>{editingCategory ? 'Edit Category' : 'Select Category'}</h2>
                            <button onClick={() => setShowModal(false)} style={{ border: 'none', background: 'none', fontSize: '24px', cursor: 'pointer' }}>&times;</button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="modal__body">
                                <div className="form-group mb-4">
                                    <label className="form-label">Category Name</label>
                                    <select 
                                        className="form-control"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    >
                                        {HR_CATEGORIES.map(catName => (
                                            <option key={catName} value={catName}>{catName}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group mb-4">
                                    <label className="form-label">Details</label>
                                    <textarea
                                        className="form-control"
                                        rows="3"
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    ></textarea>
                                </div>
                                <div className="form-row" style={{ display: 'flex', gap: '10px' }}>
                                    <input
                                        type="number"
                                        className="form-control"
                                        placeholder="Order"
                                        value={formData.displayOrder}
                                        onChange={(e) => setFormData({ ...formData, displayOrder: parseInt(e.target.value) })}
                                    />
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                                        <input
                                            type="checkbox"
                                            checked={formData.isActive}
                                            onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                                        />
                                        <label>Active</label>
                                    </div>
                                </div>
                            </div>
                            <div className="modal__footer" style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
                                <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary">Save</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Categories;