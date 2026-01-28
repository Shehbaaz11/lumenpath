// import { useState, useEffect } from 'react';
// import SearchBar from '../components/common/SearchBar';

// const API_BASE_URL = 'http://localhost:5251/api';

// function Services() {
//     const [services, setServices] = useState([]);
//     const [categories, setCategories] = useState([]);
//     const [providers, setProviders] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [searchTerm, setSearchTerm] = useState('');
//     const [showModal, setShowModal] = useState(false);
//     const [editingService, setEditingService] = useState(null);
//     const [formData, setFormData] = useState({
//         name: '',
//         nameAr: '',
//         categoryId: '',
//         providerId: '',
//         basePrice: 0,
//         pricingType: 'Fixed',
//         isActive: true,
//         description: ''
//     });

//     useEffect(() => {
//         fetchData();
//     }, []);

//     const fetchData = async () => {
//         setLoading(true);
//         try {
//             const [svcRes, catRes, proRes] = await Promise.all([
//                 fetch(`${API_BASE_URL}/Services`),
//                 fetch(`${API_BASE_URL}/Categories`),
//                 fetch(`${API_BASE_URL}/Providers`)
//             ]);

//             const [svcs, cats, pros] = await Promise.all([
//                 svcRes.json(),
//                 catRes.json(),
//                 proRes.json()
//             ]);

//             setServices(svcs);
//             setCategories(cats);
//             setProviders(pros);
//         } catch (err) {
//             console.error('Error fetching data:', err);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleOpenModal = (service = null) => {
//         if (service) {
//             setEditingService(service);
//             setFormData({
//                 name: service.name,
//                 nameAr: service.nameAr || '',
//                 categoryId: service.categoryId,
//                 providerId: service.providerId,
//                 basePrice: service.basePrice,
//                 pricingType: service.pricingType,
//                 isActive: service.isActive,
//                 description: service.description || ''
//             });
//         } else {
//             setEditingService(null);
//             setFormData({
//                 name: '',
//                 nameAr: '',
//                 categoryId: categories[0]?.id || '',
//                 providerId: providers[0]?.id || '',
//                 basePrice: 0,
//                 pricingType: 'Fixed',
//                 isActive: true,
//                 description: ''
//             });
//         }
//         setShowModal(true);
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         const method = editingService ? 'PUT' : 'POST';
//         const url = editingService
//             ? `${API_BASE_URL}/Services/${editingService.id}`
//             : `${API_BASE_URL}/Services`;

//         const body = {
//             ...formData,
//             id: editingService ? editingService.id : 0
//         };

//         try {
//             const res = await fetch(url, {
//                 method,
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify(body)
//             });

//             if (res.ok) {
//                 setShowModal(false);
//                 fetchData();
//             } else {
//                 alert('Failed to save service');
//             }
//         } catch (error) {
//             console.error('Error saving service:', error);
//         }
//     };

//     const handleDelete = async (id) => {
//         if (!window.confirm('Delete this service?')) return;
//         try {
//             await fetch(`${API_BASE_URL}/Services/${id}`, { method: 'DELETE' });
//             fetchData();
//         } catch (error) {
//             console.error('Error deleting service:', error);
//         }
//     };

//     const filteredServices = services.filter(s =>
//         s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         s.categoryName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         s.providerName?.toLowerCase().includes(searchTerm.toLowerCase())
//     );

//     return (
//         <div className="content">
//             <div className="card">
//                 <div className="card__header justify-between">
//                     <h2 className="card__title">Services Master</h2>
//                     <button className="btn btn-primary btn-sm" onClick={() => handleOpenModal()}>
//                         <i className="fas fa-plus mr-2"></i> Add Service
//                     </button>
//                 </div>
//                 <div className="card__body">
//                     <SearchBar
//                         value={searchTerm}
//                         onChange={setSearchTerm}
//                         placeholder="Search services, categories, or providers..."
//                     />

//                     {loading ? (
//                         <div className="loading-state">Loading services...</div>
//                     ) : (
//                         <div className="table-responsive">
//                             <table className="data-table">
//                                 <thead>
//                                     <tr>
//                                         <th>Service Name</th>
//                                         <th>Category</th>
//                                         <th>Provider</th>
//                                         <th>Base Price</th>
//                                         <th>Pricing</th>
//                                         <th>Status</th>
//                                         <th>Actions</th>
//                                     </tr>
//                                 </thead>
//                                 <tbody>
//                                     {filteredServices.map(service => (
//                                         <tr key={service.id}>
//                                             <td>
//                                                 <strong>{service.name}</strong>
//                                                 <div className="text-muted text-xs">{service.nameAr}</div>
//                                             </td>
//                                             <td><span className="badge badge-info">{service.categoryName}</span></td>
//                                             <td>{service.providerName}</td>
//                                             <td>{service.basePrice.toFixed(2)} QAR</td>
//                                             <td>{service.pricingType}</td>
//                                             <td>
//                                                 <span className={`badge badge-${service.isActive ? 'success' : 'danger'}`}>
//                                                     {service.isActive ? 'Active' : 'Inactive'}
//                                                 </span>
//                                             </td>
//                                             <td>
//                                                 <div className="flex gap-2">
//                                                     <button className="btn btn-icon btn-outline btn-sm" onClick={() => handleOpenModal(service)}>
//                                                         <i className="fas fa-edit"></i>
//                                                     </button>
//                                                     <button className="btn btn-icon btn-outline btn-danger btn-sm" onClick={() => handleDelete(service.id)}>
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
//                         <div className="modal__content">
//                             <div className="modal__header">
//                                 <h2>{editingService ? 'Edit Service' : 'Add New Service'}</h2>
//                                 <button className="modal__close" onClick={() => setShowModal(false)}>&times;</button>
//                             </div>
//                             <form onSubmit={handleSubmit}>
//                                 <div className="modal__body">
//                                     <div className="form-row mb-4">
//                                         <div className="form-group flex-1">
//                                             <label className="form-label">Service Name (EN)</label>
//                                             <input
//                                                 type="text"
//                                                 className="form-input"
//                                                 required
//                                                 value={formData.name}
//                                                 onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                                             />
//                                         </div>
//                                         <div className="form-group flex-1">
//                                             <label className="form-label">Service Name (AR)</label>
//                                             <input
//                                                 type="text"
//                                                 className="form-input"
//                                                 value={formData.nameAr}
//                                                 onChange={(e) => setFormData({ ...formData, nameAr: e.target.value })}
//                                             />
//                                         </div>
//                                     </div>

//                                     <div className="form-row mb-4">
//                                         <div className="form-group flex-1">
//                                             <label className="form-label">Category</label>
//                                             <select
//                                                 className="form-input"
//                                                 value={formData.categoryId}
//                                                 onChange={(e) => setFormData({ ...formData, categoryId: parseInt(e.target.value) })}
//                                             >
//                                                 {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
//                                             </select>
//                                         </div>
//                                         <div className="form-group flex-1">
//                                             <label className="form-label">Provider</label>
//                                             <select
//                                                 className="form-input"
//                                                 value={formData.providerId}
//                                                 onChange={(e) => setFormData({ ...formData, providerId: parseInt(e.target.value) })}
//                                             >
//                                                 {providers.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
//                                             </select>
//                                         </div>
//                                     </div>

//                                     <div className="form-row mb-4">
//                                         <div className="form-group flex-1">
//                                             <label className="form-label">Base Price (QAR)</label>
//                                             <input
//                                                 type="number"
//                                                 step="0.01"
//                                                 className="form-input"
//                                                 value={formData.basePrice}
//                                                 onChange={(e) => setFormData({ ...formData, basePrice: parseFloat(e.target.value) })}
//                                             />
//                                         </div>
//                                         <div className="form-group flex-1">
//                                             <label className="form-label">Pricing Type</label>
//                                             <select
//                                                 className="form-input"
//                                                 value={formData.pricingType}
//                                                 onChange={(e) => setFormData({ ...formData, pricingType: e.target.value })}
//                                             >
//                                                 <option value="Fixed">Fixed</option>
//                                                 <option value="Hourly">Hourly</option>
//                                                 <option value="Quote">By Quote</option>
//                                             </select>
//                                         </div>
//                                     </div>

//                                     <div className="form-group mb-4">
//                                         <label className="form-label">Description</label>
//                                         <textarea
//                                             className="form-input"
//                                             rows="3"
//                                             value={formData.description}
//                                             onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//                                         ></textarea>
//                                     </div>

//                                     <div className="form-group flex items-center gap-2">
//                                         <input
//                                             type="checkbox"
//                                             id="isServiceActive"
//                                             checked={formData.isActive}
//                                             onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
//                                         />
//                                         <label htmlFor="isServiceActive" className="cursor-pointer">Active and Visible</label>
//                                     </div>
//                                 </div>
//                                 <div className="modal__footer">
//                                     <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
//                                     <button type="submit" className="btn btn-primary">
//                                         {editingService ? 'Update Service' : 'Create Service'}
//                                     </button>
//                                 </div>
//                             </form>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// }

// export default Services;

import { useState, useEffect } from 'react';
import SearchBar from '../components/common/SearchBar';

const API_BASE_URL = 'http://localhost:5251/api';

function Services() {
    const [services, setServices] = useState([]);
    const [categories, setCategories] = useState([]);
    const [providers, setProviders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingService, setEditingService] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        nameAr: '',
        categoryId: '',
        providerId: '',
        basePrice: 0,
        pricingType: 'Fixed',
        isActive: true,
        description: ''
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [svcRes, catRes, proRes] = await Promise.all([
                fetch(`${API_BASE_URL}/Services`),
                fetch(`${API_BASE_URL}/Categories`),
                fetch(`${API_BASE_URL}/Providers`)
            ]);

            const svcs = await svcRes.json();
            const cats = await catRes.json();
            const pros = await proRes.json();

            setServices(Array.isArray(svcs) ? svcs : []);
            setCategories(Array.isArray(cats) ? cats : []);
            setProviders(Array.isArray(pros) ? pros : []);
            
            if (cats.length > 0 && !formData.categoryId) {
                setFormData(prev => ({ 
                    ...prev, 
                    categoryId: cats[0].id, 
                    providerId: pros[0]?.id || '' 
                }));
            }
        } catch (err) {
            console.error('Error fetching data:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (service = null) => {
        if (service) {
            setEditingService(service);
            setFormData({
                name: service.name,
                nameAr: service.nameAr || '',
                categoryId: service.categoryId,
                providerId: service.providerId,
                basePrice: service.basePrice,
                pricingType: service.pricingType || 'Fixed',
                isActive: service.isActive,
                description: service.description || ''
            });
        } else {
            setEditingService(null);
            setFormData({
                name: '',
                nameAr: '',
                categoryId: categories[0]?.id || '',
                providerId: providers[0]?.id || '',
                basePrice: 0,
                pricingType: 'Fixed',
                isActive: true,
                description: ''
            });
        }
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const method = editingService ? 'PUT' : 'POST';
        const url = editingService
            ? `${API_BASE_URL}/Services/${editingService.id}`
            : `${API_BASE_URL}/Services`;
    
        const pricingTypeMap = { 'Fixed': 0, 'Hourly': 1, 'Quote': 2 };
    
        // FINAL CORRECTED BODY
        const body = {
            id: editingService ? editingService.id : 0,
            providerId: parseInt(formData.providerId),
            categoryId: parseInt(formData.categoryId),
            name: formData.name,
            nameAr: formData.nameAr || "",
            description: formData.description || "",
            descriptionAr: "", 
            pricingType: pricingTypeMap[formData.pricingType] ?? 0,
            basePrice: parseFloat(formData.basePrice) || 0,
            currency: "QAR",
            isActive: formData.isActive,
            // Mandatory Navigation properties for some .NET backends
            provider: null,
            category: null
        };
    
        try {
            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });
    
            if (res.ok) {
                setShowModal(false);
                fetchData();
                alert("Success: Service Added!");
            } else {
                const err = await res.json();
                console.log("Details:", err);
                alert(`Error: ${JSON.stringify(err.errors)}`);
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this service?')) return;
        try {
            const res = await fetch(`${API_BASE_URL}/Services/${id}`, { method: 'DELETE' });
            if (res.ok) fetchData();
        } catch (error) {
            console.error('Error deleting service:', error);
        }
    };

    const filteredServices = services.filter(s =>
        (s.name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
        (s.categoryName || "").toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="content">
            <div className="card">
                <div className="card__header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2 className="card__title">Services Master</h2>
                    <button className="btn btn-primary btn-sm" onClick={() => handleOpenModal()}>
                        <i className="fas fa-plus mr-2"></i> Add Service
                    </button>
                </div>
                <div className="card__body">
                    <SearchBar
                        value={searchTerm}
                        onChange={setSearchTerm}
                        placeholder="Search services..."
                    />

                    {loading ? (
                        <div className="loading-state">Loading services...</div>
                    ) : (
                        <div className="table-responsive">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Service Name</th>
                                        <th>Category</th>
                                        <th>Base Price</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredServices.map(service => (
                                        <tr key={service.id}>
                                            <td>
                                                <strong>{service.name}</strong>
                                                <div className="text-muted" style={{ fontSize: '12px' }}>{service.nameAr}</div>
                                            </td>
                                            <td><span className="badge badge-info">{service.categoryName || 'General'}</span></td>
                                            <td>{service.basePrice?.toFixed(2)} QAR</td>
                                            <td>
                                                <span className={`badge badge-${service.isActive ? 'success' : 'danger'}`}>
                                                    {service.isActive ? 'Active' : 'Inactive'}
                                                </span>
                                            </td>
                                            <td>
                                                <div style={{ display: 'flex', gap: '8px' }}>
                                                    <button className="btn btn-icon btn-sm" onClick={() => handleOpenModal(service)}>
                                                        <i className="fas fa-edit"></i>
                                                    </button>
                                                    <button className="btn btn-icon btn-danger btn-sm" onClick={() => handleDelete(service.id)}>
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
                    <div className="modal active" style={{ background: 'white', padding: '20px', borderRadius: '8px', width: '500px', maxWidth: '90%' }}>
                        <div className="modal__header" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                            <h2>{editingService ? 'Edit Service' : 'Add New Service'}</h2>
                            <button onClick={() => setShowModal(false)} style={{ border: 'none', background: 'none', fontSize: '24px', cursor: 'pointer' }}>&times;</button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group mb-3">
                                <label className="form-label">Service Name (EN)</label>
                                <input type="text" className="form-control" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                            </div>
                            
                            <div className="form-group mb-3">
                                <label className="form-label">Category</label>
                                <select className="form-control" value={formData.categoryId} onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })} required>
                                    <option value="">Select Category</option>
                                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                            </div>

                            {/* ADDED PROVIDER DROPDOWN HERE */}
                            <div className="form-group mb-3">
                                <label className="form-label">Provider</label>
                                <select className="form-control" value={formData.providerId} onChange={(e) => setFormData({ ...formData, providerId: e.target.value })} required>
                                    <option value="">Select Provider</option>
                                    {providers.map(p => (
                                        <option key={p.id} value={p.id}>{p.fullName || p.name || `Provider #${p.id}`}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group mb-3">
                                <label className="form-label">Base Price (QAR)</label>
                                <input type="number" step="0.01" className="form-control" value={formData.basePrice} onChange={(e) => setFormData({ ...formData, basePrice: e.target.value })} />
                            </div>

                            <div className="form-group mb-4">
                                <label>
                                    <input type="checkbox" checked={formData.isActive} onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })} /> Active and Visible
                                </label>
                            </div>

                            <div className="modal__footer" style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                                <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary">{editingService ? 'Update' : 'Create'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Services;
