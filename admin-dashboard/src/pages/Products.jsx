import React, { useEffect, useState } from 'react';
import api from '../api';
import {
    Plus, Trash, Upload, ChevronRight, Package,
    Search, Download, Filter, MoreHorizontal, ChevronDown, Edit
} from 'lucide-react';
import ConfirmationModal from '../components/ConfirmationModal';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [view, setView] = useState('list'); // 'list' or 'add'
    const [searchTerm, setSearchTerm] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [isSaving, setIsSaving] = useState(false);
    const [categories, setCategories] = useState([]);

    // Form State
    const [formData, setFormData] = useState({
        name: '', category_name: 'all', description: '', price: '', stock: '', badge: 'none'
    });
    const [image, setImage] = useState(null);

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

    const fetchData = async () => {
        try {
            const [prodRes, catRes] = await Promise.all([
                api.get('/products'),
                api.get('/categories')
            ]);
            setProducts(prodRes.data);
            setCategories(catRes.data);
        } catch (err) {
            console.error("Error fetching data:", err);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);
    const handleSubmit = async (e) => {
        e.preventDefault();

        const isUpdate = !!editingId;
        openModal({
            title: isUpdate ? 'Update Product' : 'Save Product',
            message: `Are you sure you want to ${isUpdate ? 'update' : 'save'} this product?`,
            type: 'confirm',
            confirmText: isUpdate ? 'Update' : 'Save',
            onConfirm: async () => {
                await executeSubmit();
            }
        });
    };

    const executeSubmit = async () => {
        setIsSaving(true);
        const data = new FormData();
        // Append all fields
        data.append('name', formData.name);
        data.append('category_name', formData.category_name);
        data.append('price', formData.price);
        data.append('stock', formData.stock);
        data.append('description', formData.description);
        data.append('badge', formData.badge);

        if (image) data.append('image', image);

        try {
            if (editingId !== null) {
                await api.put(`/products/${editingId}`, data);
            } else {
                await api.post('/products', data);
            }

            setFormData({ name: '', category_name: 'all', description: '', price: '', stock: '', badge: 'none' });
            setImage(null);
            setEditingId(null);
            setView('list'); // Go back to list view
            fetchData();
        } catch (err) {
            console.error("Error saving product:", err);
        } finally {
            setIsSaving(false);
        }
    };

    const handleEdit = (product) => {
        setFormData({
            name: product.name || '',
            category_name: product.category_name || 'all',
            description: product.description || '',
            price: product.price || 0,
            stock: product.stock || 0,
            badge: product.badge || 'none'
        });
        setEditingId(product.id);
        setView('add'); // Reuse the add view for editing
    };

    const handleCancel = () => {
        setFormData({ name: '', category_name: '', description: '', price: '', stock: '', badge: 'none' });
        setImage(null);
        setEditingId(null);
        setView('list');
    };

    const handleDelete = async (id) => {
        openModal({
            title: 'Delete Product',
            message: 'Are you sure you want to delete this product? This action cannot be undone.',
            type: 'danger',
            confirmText: 'Delete',
            onConfirm: async () => {
                try {
                    await api.delete(`/products/${id}`);
                    fetchData();
                } catch (err) {
                    console.error("Error deleting product:", err);
                }
            }
        });
    };

    // Filter products
    const filteredProducts = products.filter(p => {
        const nameMatch = p.name?.toLowerCase().includes(searchTerm.toLowerCase());
        const categoryMatch = p.category_name?.toLowerCase().includes(searchTerm.toLowerCase());
        return nameMatch || categoryMatch;
    });

    return (
        <div className="products-container" style={{ position: 'relative', minHeight: '100vh' }}>
            {view === 'add' ? (
                <div className="product-add-page">
                    <div className="page-header">
                        <h2 style={{ fontSize: '24px', fontWeight: '700' }}>{editingId ? 'Edit Product' : 'Add Product'}</h2>
                        <div className="breadcrumb">
                            <span style={{ cursor: 'pointer' }} onClick={handleCancel}>Products</span>
                            <ChevronRight size={14} />
                            <span className="active">{editingId ? 'Edit Product' : 'Add Product'}</span>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="card">
                            <div className="card-title">Product Information</div>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label className="label">Product Name</label>
                                    <input
                                        className="input"
                                        placeholder="Enter product name"
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="label">Category</label>
                                    <select
                                        className="select"
                                        value={formData.category_name}
                                        onChange={e => setFormData({ ...formData, category_name: e.target.value })}
                                        required
                                    >
                                        <option value="">Select Category</option>
                                        <option value="all">all</option>
                                        {categories.map(cat => (
                                            <option key={cat.id} value={cat.name}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="label">Price ($)</label>
                                    <input
                                        className="input"
                                        type="number"
                                        step="0.01"
                                        placeholder="0.00"
                                        value={formData.price}
                                        onChange={e => setFormData({ ...formData, price: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="label">Stock Units</label>
                                    <input
                                        className="input"
                                        type="number"
                                        placeholder="Quantity in stock"
                                        value={formData.stock}
                                        onChange={e => setFormData({ ...formData, stock: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="label">Product Badge</label>
                                    <select
                                        className="select"
                                        value={formData.badge}
                                        onChange={e => setFormData({ ...formData, badge: e.target.value })}
                                    >
                                        <option value="none">None</option>
                                        <option value="new">New</option>
                                        <option value="hot">Hot</option>
                                        <option value="limited">Limited</option>
                                        <option value="flash sale">Flash Sale</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="label">Product Image</label>
                                    <label className="input" style={{ cursor: 'pointer', background: '#f8fafc', border: '1px dashed var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                                        <Upload size={18} color="var(--primary)" />
                                        {image ? image.name : 'Upload product photo'}
                                        <input type="file" hidden onChange={e => setImage(e.target.files[0])} />
                                    </label>
                                </div>

                                <div className="form-group-full">
                                    <label className="label">Description</label>
                                    <textarea
                                        className="textarea"
                                        rows="4"
                                        placeholder="Detailed product description..."
                                        value={formData.description}
                                        onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    />
                                </div>

                                <div className="form-group-full" style={{ marginTop: '10px', display: 'flex', gap: '10px' }}>
                                    <button type="submit" className="btn-primary" style={{ padding: '12px 40px' }} disabled={isSaving}>
                                        {isSaving ? 'Processing...' : (editingId ? 'Update Product' : 'Save Product')}
                                    </button>
                                    <button type="button" className="btn-outline" onClick={handleCancel} disabled={isSaving}>Cancel</button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            ) : (
                <div className="products-page">
                    <div className="page-header">
                        <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#1c2434' }}>Product List</h2>
                        <div className="breadcrumb">
                            <span>Home</span>
                            <ChevronRight size={14} />
                            <span className="active">Product List</span>
                        </div>
                    </div>

                    <div className="table-container">
                        <div className="table-control-bar">
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                                <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1c2434' }}>Products List</h3>
                                <p style={{ fontSize: '14px', color: '#64748b' }}>Track your store's progress to boost your sales.</p>
                            </div>

                            <div style={{ display: 'flex', gap: '15px' }}>
                                <button className="btn-outline">
                                    <Download size={16} /> Export <ChevronDown size={14} style={{ marginLeft: '5px' }} />
                                </button>
                                <button className="btn-primary" onClick={() => { setEditingId(null); setView('add'); }} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Plus size={18} /> Add Product
                                </button>
                            </div>
                        </div>

                        <div className="table-control-bar" style={{ borderBottom: 'none', paddingBottom: '0' }}>
                            <div className="search-input-group">
                                <Search size={18} color="#64748b" />
                                <input
                                    placeholder="Search..."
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
                                        <th>Products</th>
                                        <th>Category</th>
                                        <th>Brand</th>
                                        <th>Price</th>
                                        <th>Stock</th>
                                        <th>Created At</th>
                                        <th style={{ textAlign: 'right' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredProducts.map(p => {
                                        const isOutOfStock = parseInt(p.stock) === 0;
                                        return (
                                            <tr key={p.id}>
                                                <td>
                                                    <div className="checkbox-wrapper"></div>
                                                </td>
                                                <td>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                                        {p.image ? (
                                                            <img src={`http://127.0.0.1:5000/uploads/${p.image}`} width="50" height="50" style={{ borderRadius: '4px', objectFit: 'cover' }} />
                                                        ) : (
                                                            <div style={{ width: '50px', height: '50px', background: '#eff2fe', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                                <Package size={24} color="var(--primary)" />
                                                            </div>
                                                        )}
                                                        <div>
                                                            <div style={{ fontWeight: '500', color: '#1c2434', marginBottom: '4px' }}>{p.name}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>{p.category_name || <span style={{ color: '#94a3b8', fontSize: '13px' }}>No Category</span>}</td>
                                                <td>Generic</td>
                                                <td style={{ fontWeight: '600' }}>${parseFloat(p.price).toFixed(2)}</td>
                                                <td>
                                                    {isOutOfStock ? (
                                                        <span className="badge-danger">Out of Stock</span>
                                                    ) : (
                                                        <span className="badge-success">In Stock</span>
                                                    )}
                                                </td>
                                                <td>01 Jan, 2025</td>
                                                <td style={{ textAlign: 'right' }}>
                                                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                                                        <button style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#3c50e0' }} onClick={() => handleEdit(p)}>
                                                            <Edit size={16} />
                                                        </button>
                                                        <button onClick={() => handleDelete(p.id)} style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}>
                                                            <Trash size={16} color="#ef4444" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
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

export default Products;
