import React, { useEffect, useState } from 'react';
import api from '../api';
import { Ticket, Plus, Trash, Edit, CheckCircle, ChevronRight, Download, ChevronDown, Filter, Search } from 'lucide-react';
import ConfirmationModal from '../components/ConfirmationModal';

const Coupons = () => {
    const [coupons, setCoupons] = useState([]);
    const [view, setView] = useState('list'); // 'list' or 'add'
    const [searchTerm, setSearchTerm] = useState('');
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

    // Form State
    const [formData, setFormData] = useState({
        code: '',
        discount_value: '',
        discount_type: 'percentage',
        status: 'Active',
        expiry_date: ''
    });

    const fetchCoupons = async () => {
        try {
            const res = await api.get('/coupons');
            setCoupons(res.data);
        } catch (err) {
            console.error("Error fetching coupons:", err);
        }
    };

    useEffect(() => {
        fetchCoupons();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const action = editingId ? 'update' : 'save';
        openModal({
            title: `${action.charAt(0).toUpperCase() + action.slice(1)} Coupon`,
            message: `Are you sure you want to ${action} this coupon?`,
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
                await api.put(`/coupons/${editingId}`, formData);
            } else {
                await api.post('/coupons', formData);
            }
            handleCancel();
            fetchCoupons();
        } catch (err) {
            console.error("Error saving coupon:", err);
        } finally {
            setIsSaving(false);
        }
    };

    const handleEdit = (coupon) => {
        setFormData({
            code: coupon.code,
            discount_value: coupon.discount_value,
            discount_type: coupon.discount_type,
            status: coupon.status,
            expiry_date: coupon.expiry_date ? coupon.expiry_date.split('T')[0] : ''
        });
        setEditingId(coupon.id);
        setView('add');
    };

    const handleCancel = () => {
        setFormData({
            code: '',
            discount_value: '',
            discount_type: 'percentage',
            status: 'Active',
            expiry_date: ''
        });
        setEditingId(null);
        setView('list');
    };

    const handleDelete = async (id) => {
        openModal({
            title: 'Delete Coupon',
            message: 'Are you sure you want to delete this coupon? This action cannot be undone.',
            type: 'danger',
            confirmText: 'Delete',
            onConfirm: async () => {
                try {
                    await api.delete(`/coupons/${id}`);
                    fetchCoupons();
                } catch (err) {
                    console.error("Error deleting coupon:", err);
                }
            }
        });
    };

    const filteredCoupons = coupons.filter(c =>
        c.code.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="coupons-container" style={{ position: 'relative', minHeight: '100vh' }}>
            {view === 'add' ? (
                <div className="coupon-add-page">
                    <div className="page-header">
                        <h2 style={{ fontSize: '24px', fontWeight: '700' }}>{editingId ? 'Edit Coupon' : 'Add Coupon'}</h2>
                        <div className="breadcrumb">
                            <span style={{ cursor: 'pointer' }} onClick={handleCancel}>Coupons</span>
                            <ChevronRight size={14} />
                            <span className="active">{editingId ? 'Edit Coupon' : 'Add Coupon'}</span>
                        </div>
                    </div>

                    <div className="card">
                        <div className="card-title">Coupon Details</div>
                        <form onSubmit={handleSubmit}>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label className="label">Coupon Code</label>
                                    <input
                                        className="input"
                                        placeholder="e.g. WELCOME20"
                                        value={formData.code}
                                        onChange={e => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="label">Discount Value</label>
                                    <input
                                        className="input"
                                        type="number"
                                        placeholder="e.g. 20"
                                        value={formData.discount_value}
                                        onChange={e => setFormData({ ...formData, discount_value: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="label">Discount Type</label>
                                    <select className="select" value={formData.discount_type} onChange={e => setFormData({ ...formData, discount_type: e.target.value })}>
                                        <option value="percentage">Percentage (%)</option>
                                        <option value="fixed">Fixed Amount ($)</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="label">Status</label>
                                    <select className="select" value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value })}>
                                        <option value="Active">Active</option>
                                        <option value="Expired">Expired</option>
                                        <option value="Inactive">Inactive</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="label">Expiry Date</label>
                                    <input
                                        className="input"
                                        type="date"
                                        value={formData.expiry_date}
                                        onChange={e => setFormData({ ...formData, expiry_date: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                                <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }} disabled={isSaving}>
                                    <Ticket size={18} /> {isSaving ? 'Processing...' : (editingId !== null ? 'Update Coupon' : 'Save Coupon')}
                                </button>
                                <button type="button" className="btn-outline" onClick={handleCancel} disabled={isSaving}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            ) : (
                <div className="coupons-page">
                    <div className="page-header">
                        <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Coupons</h2>
                        <div className="breadcrumb">
                            <span>Home</span>
                            <ChevronRight size={14} />
                            <span className="active">Coupons</span>
                        </div>
                    </div>

                    <div className="table-container">
                        <div className="table-control-bar">
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                                <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Coupon List</h3>
                                <p style={{ fontSize: '14px', color: '#64748b' }}>Manage your store's promotional codes.</p>
                            </div>

                            <div style={{ display: 'flex', gap: '15px' }}>
                                <button className="btn-outline">
                                    <Download size={16} /> Export <ChevronDown size={14} style={{ marginLeft: '5px' }} />
                                </button>
                                <button className="btn-primary" onClick={() => { setEditingId(null); setView('add'); }} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Plus size={18} /> Add Coupon
                                </button>
                            </div>
                        </div>

                        <div className="table-control-bar" style={{ borderBottom: 'none', paddingBottom: '0' }}>
                            <div className="search-input-group">
                                <Search size={18} color="#64748b" />
                                <input
                                    placeholder="Search coupons..."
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
                                        <th style={{ width: '50px' }}><div className="checkbox-wrapper"></div></th>
                                        <th>Code</th>
                                        <th>Discount</th>
                                        <th>Type</th>
                                        <th>Status</th>
                                        <th>Expiry Date</th>
                                        <th style={{ textAlign: 'center' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredCoupons.map(c => (
                                        <tr key={c.id}>
                                            <td><div className="checkbox-wrapper"></div></td>
                                            <td><span style={{ fontWeight: '700', fontFamily: 'monospace', background: '#eef2ff', color: '#4f46e5', padding: '4px 8px', borderRadius: '4px' }}>{c.code}</span></td>
                                            <td>{c.discount_type === 'percentage' ? `${c.discount_value}%` : `$${parseFloat(c.discount_value).toFixed(2)}`}</td>
                                            <td>{c.discount_type.charAt(0).toUpperCase() + c.discount_type.slice(1)}</td>
                                            <td>
                                                <span className={c.status === 'Active' ? 'badge-success' : 'badge-danger'}>
                                                    {c.status}
                                                </span>
                                            </td>
                                            <td>{c.expiry_date ? new Date(c.expiry_date).toLocaleDateString() : 'N/A'}</td>
                                            <td style={{ textAlign: 'center' }}>
                                                <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
                                                    <button onClick={() => handleEdit(c)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}><Edit size={16} color="#3c50e0" /></button>
                                                    <button onClick={() => handleDelete(c.id)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}><Trash size={16} color="#ef4444" /></button>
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

export default Coupons;
