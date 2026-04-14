import React, { useEffect, useState } from 'react';
import api from '../api';
import { Plus, Trash, Layers, ChevronRight, Search, Download, Filter, MoreHorizontal, ChevronDown, Edit } from 'lucide-react';
import ConfirmationModal from '../components/ConfirmationModal';

const Categories = () => {
    const [categories, setCategories] = useState([]);
    const [view, setView] = useState('list'); // 'list' or 'add'
    const [searchTerm, setSearchTerm] = useState('');
    const [name, setName] = useState('');
    const [status, setStatus] = useState('active');
    const [editingId, setEditingId] = useState(null);
    const [isSaving, setIsSaving] = useState(false);

    // Modal State
    const [modalConfig, setModalConfig] = useState({
        isOpen: false,
        title: '',
        message: '',
        type: 'confirm',
        onConfirm: () => { }
    });

    const openModal = (config) => {
        setModalConfig({ ...config, isOpen: true });
    };

    const closeModal = () => {
        setModalConfig(prev => ({ ...prev, isOpen: false }));
    };

    const fetchCategories = async () => {
        try {
            const res = await api.get('/categories');
            setCategories(res.data);
        } catch (err) {
            console.error("Error fetching categories:", err);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const action = editingId ? 'update' : 'save';
        openModal({
            title: `${action.charAt(0).toUpperCase() + action.slice(1)} Category`,
            message: `Are you sure you want to ${action} this category?`,
            type: 'confirm',
            confirmText: editingId ? 'Update' : 'Save',
            onConfirm: async () => {
                await executeSubmit();
            }
        });
    };

    const executeSubmit = async () => {
        setIsSaving(true);
        try {
            if (editingId !== null) {
                await api.put(`/categories/${editingId}`, { name, status });
            } else {
                await api.post('/categories', { name, status });
            }
            handleCancel();
            fetchCategories();
        } catch (err) {
            console.error("Error saving category:", err);
        } finally {
            setIsSaving(false);
        }
    };

    const handleEdit = (category) => {
        setName(category.name);
        setStatus(category.status);
        setEditingId(category.id);
        setView('add');
    };

    const handleCancel = () => {
        setName('');
        setStatus('active');
        setEditingId(null);
        setView('list');
    };

    const handleDelete = async (id) => {
        openModal({
            title: 'Delete Category',
            message: 'Are you sure you want to delete this category? This action cannot be undone.',
            type: 'danger',
            confirmText: 'Delete',
            onConfirm: async () => {
                try {
                    await api.delete(`/categories/${id}`);
                    fetchCategories();
                } catch (err) {
                    console.error("Error deleting category:", err);
                }
            }
        });
    };

    // Filter categories
    const filteredCategories = categories.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="categories-container" style={{ position: 'relative', minHeight: '100vh' }}>
            {view === 'add' ? (
                <div className="category-add-page">
                    <div className="page-header">
                        <h2 style={{ fontSize: '24px', fontWeight: '700' }}>{editingId ? 'Edit Category' : 'Add Category'}</h2>
                        <div className="breadcrumb">
                            <span style={{ cursor: 'pointer' }} onClick={handleCancel}>Categories</span>
                            <ChevronRight size={14} />
                            <span className="active">{editingId ? 'Edit Category' : 'Add Category'}</span>
                        </div>
                    </div>

                    <div className="card">
                        <div className="card-title">Category Details</div>
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '500px' }}>
                            <div className="form-group">
                                <label className="label">Category Name</label>
                                <input
                                    className="input"
                                    placeholder="e.g. Vegetables, Fruits"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="label">Status</label>
                                <select className="select" value={status} onChange={(e) => setStatus(e.target.value)}>
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                </select>
                            </div>
                            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                                <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }} disabled={isSaving}>
                                    <Plus size={18} /> {isSaving ? 'Processing...' : (editingId !== null ? 'Update Category' : 'Save Category')}
                                </button>
                                <button type="button" className="btn-outline" onClick={handleCancel} disabled={isSaving}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            ) : (
                <div className="categories-page">
                    <div className="page-header">
                        <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Categories</h2>
                        <div className="breadcrumb">
                            <span>Home</span>
                            <ChevronRight size={14} />
                            <span className="active">Categories</span>
                        </div>
                    </div>

                    <div className="table-container">
                        <div className="table-control-bar">
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                                <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Category List</h3>
                                <p style={{ fontSize: '14px', color: '#64748b' }}>Manage your product categories.</p>
                            </div>

                            <div style={{ display: 'flex', gap: '15px' }}>
                                <button className="btn-outline">
                                    <Download size={16} /> Export <ChevronDown size={14} style={{ marginLeft: '5px' }} />
                                </button>
                                <button className="btn-primary" onClick={() => { setEditingId(null); setView('add'); }} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Plus size={18} /> Add Category
                                </button>
                            </div>
                        </div>

                        <div className="table-control-bar" style={{ borderBottom: 'none', paddingBottom: '0' }}>
                            <div className="search-input-group">
                                <Search size={18} color="#64748b" />
                                <input
                                    placeholder="Search categories..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <button className="btn-outline">
                                <Filter size={16} /> Filter
                            </button>
                        </div>

                        <div style={{ padding: '20px' }}>
                            <table>
                                <thead>
                                    <tr>
                                        <th style={{ width: '50px' }}>
                                            <div className="checkbox-wrapper"></div>
                                        </th>
                                        <th>Category Name</th>
                                        <th>Status</th>
                                        <th style={{ textAlign: 'center' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredCategories.map(cat => (
                                        <tr key={cat.id}>
                                            <td>
                                                <div className="checkbox-wrapper"></div>
                                            </td>
                                            <td><span style={{ fontWeight: '600', color: '#1c2434' }}>{cat.name}</span></td>
                                            <td>
                                                <span className={cat.status === 'active' ? 'badge-success' : 'badge-danger'}>
                                                    {cat.status}
                                                </span>
                                            </td>
                                            <td style={{ textAlign: 'center' }}>
                                                <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
                                                    <button onClick={() => handleEdit(cat)} style={{ color: '#3c50e0', background: 'none', border: 'none', cursor: 'pointer' }}>
                                                        <Edit size={18} />
                                                    </button>
                                                    <button onClick={() => handleDelete(cat.id)} style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}>
                                                        <Trash size={18} color="#ef4444" />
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
            )}

            <ConfirmationModal
                isOpen={modalConfig.isOpen}
                onClose={closeModal}
                onConfirm={modalConfig.onConfirm}
                title={modalConfig.title}
                message={modalConfig.message}
                type={modalConfig.type}
                confirmText={modalConfig.confirmText}
                isLoading={isSaving}
            />
        </div>
    );
};

export default Categories;
