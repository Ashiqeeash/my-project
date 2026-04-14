import React, { useEffect, useState } from 'react';
import api from '../api';
import { Shield, Plus, Edit, Trash, ChevronRight, Download, ChevronDown, Filter, Search } from 'lucide-react';
import ConfirmationModal from '../components/ConfirmationModal';

const UsersRoles = () => {
    const [users, setUsers] = useState([]);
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
        name: '', email: '', password: '', role: 'Manager', status: 'active'
    });

    const fetchUsers = async () => {
        try {
            const res = await api.get('/admins');
            setUsers(res.data);
        } catch (err) {
            console.error("Error fetching admin users:", err);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const action = editingId ? 'update' : 'save';
        openModal({
            title: `${action.charAt(0).toUpperCase() + action.slice(1)} User`,
            message: `Are you sure you want to ${action} this user?`,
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
                await api.put(`/admins/${editingId}`, formData);
            } else {
                await api.post('/admins', formData);
            }
            handleCancel();
            fetchUsers();
        } catch (err) {
            console.error("Error saving admin:", err);
        } finally {
            setIsSaving(false);
        }
    };

    const handleEdit = (user) => {
        setFormData({
            name: user.name,
            email: user.email,
            password: '', // Don't pre-fill password
            role: user.role,
            status: user.status
        });
        setEditingId(user.id);
        setView('add');
    };

    const handleCancel = () => {
        setFormData({ name: '', email: '', password: '', role: 'Manager', status: 'active' });
        setEditingId(null);
        setView('list');
    };

    const handleDelete = async (id) => {
        openModal({
            title: 'Delete User',
            message: 'Are you sure you want to delete this user? This action cannot be undone.',
            type: 'danger',
            confirmText: 'Delete',
            onConfirm: async () => {
                try {
                    await api.delete(`/admins/${id}`);
                    fetchUsers();
                } catch (err) {
                    console.error("Error deleting admin:", err);
                }
            }
        });
    };

    const filteredUsers = users.filter(u =>
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="users-container" style={{ position: 'relative', minHeight: '100vh' }}>
            {view === 'add' ? (
                <div className="users-add-page">
                    <div className="page-header">
                        <h2 style={{ fontSize: '24px', fontWeight: '700' }}>{editingId ? 'Edit Admin' : 'Add Admin'}</h2>
                        <div className="breadcrumb">
                            <span style={{ cursor: 'pointer' }} onClick={handleCancel}>Users</span>
                            <ChevronRight size={14} />
                            <span className="active">{editingId ? 'Edit Admin' : 'Add Admin'}</span>
                        </div>
                    </div>

                    <div className="card">
                        <div className="card-title">User Details</div>
                        <form onSubmit={handleSubmit}>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label className="label">Full Name</label>
                                    <input
                                        className="input"
                                        placeholder="Enter full name"
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="label">Email Address</label>
                                    <input
                                        className="input"
                                        type="email"
                                        placeholder="email@example.com"
                                        value={formData.email}
                                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                                        required
                                    />
                                </div>
                                {!editingId && (
                                    <div className="form-group">
                                        <label className="label">Password</label>
                                        <input
                                            className="input"
                                            type="password"
                                            placeholder="Min 6 characters"
                                            value={formData.password}
                                            onChange={e => setFormData({ ...formData, password: e.target.value })}
                                            required
                                        />
                                    </div>
                                )}
                                <div className="form-group">
                                    <label className="label">Role</label>
                                    <select className="select" value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value })}>
                                        <option value="Super Admin">Super Admin</option>
                                        <option value="Manager">Manager</option>
                                        <option value="Editor">Editor</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="label">Status</label>
                                    <select className="select" value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value })}>
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                    </select>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                                <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }} disabled={isSaving}>
                                    <Shield size={18} /> {isSaving ? 'Processing...' : (editingId !== null ? 'Update User' : 'Save User')}
                                </button>
                                <button type="button" className="btn-outline" onClick={handleCancel} disabled={isSaving}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            ) : (
                <div className="users-page">
                    <div className="page-header">
                        <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Users & Roles</h2>
                        <div className="breadcrumb">
                            <span>Home</span>
                            <ChevronRight size={14} />
                            <span className="active">Users & Roles</span>
                        </div>
                    </div>

                    <div className="table-container">
                        <div className="table-control-bar">
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                                <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Admin Users</h3>
                                <p style={{ fontSize: '14px', color: '#64748b' }}>Manage your team and permissions.</p>
                            </div>

                            <div style={{ display: 'flex', gap: '15px' }}>
                                <button className="btn-outline">
                                    <Download size={16} /> Export <ChevronDown size={14} style={{ marginLeft: '5px' }} />
                                </button>
                                <button className="btn-primary" onClick={() => { setEditingId(null); setView('add'); }} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Plus size={18} /> Add User
                                </button>
                            </div>
                        </div>

                        <div className="table-control-bar" style={{ borderBottom: 'none', paddingBottom: '0' }}>
                            <div className="search-input-group">
                                <Search size={18} color="#64748b" />
                                <input
                                    placeholder="Search users..."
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
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Role</th>
                                        <th>Status</th>
                                        <th style={{ textAlign: 'center' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredUsers.map(u => (
                                        <tr key={u.id}>
                                            <td><span style={{ fontWeight: '500' }}>{u.name}</span></td>
                                            <td>{u.email}</td>
                                            <td>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                                                    <Shield size={14} color="#6366f1" /> {u.role}
                                                </div>
                                            </td>
                                            <td>
                                                <span className={u.status === 'active' ? 'badge-success' : 'badge-danger'}>
                                                    {u.status}
                                                </span>
                                            </td>
                                            <td style={{ textAlign: 'center' }}>
                                                <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
                                                    <button onClick={() => handleEdit(u)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}><Edit size={16} color="#3c50e0" /></button>
                                                    <button onClick={() => handleDelete(u.id)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}><Trash size={16} color="#ef4444" /></button>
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

export default UsersRoles;
