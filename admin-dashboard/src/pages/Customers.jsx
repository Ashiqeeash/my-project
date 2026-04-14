import React, { useEffect, useState } from 'react';
import api from '../api';
import { Users, Mail, Phone, Calendar, ChevronRight, Search, Download, Filter, ChevronDown, Trash, Edit } from 'lucide-react';

const Customers = () => {
    const [customers, setCustomers] = useState([]);
    const [stats, setStats] = useState({ totalCustomers: 0, recentCustomers: 0 });
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [custRes, statsRes] = await Promise.all([
                    api.get('/customers'),
                    api.get('/customers/stats')
                ]);
                setCustomers(custRes.data);
                setStats(statsRes.data);
            } catch (err) {
                console.error("Error fetching customers:", err);
            }
        };
        fetchData();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Delete this customer? This will also remove their order history.')) {
            try {
                await api.delete(`/customers/${id}`);
                const custRes = await api.get('/customers');
                setCustomers(custRes.data);
            } catch (err) {
                console.error("Error deleting customer:", err);
            }
        }
    };

    const filteredCustomers = customers.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="customers-page">
            <div className="page-header">
                <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Customers</h2>
                <div className="breadcrumb">
                    <span>Home</span>
                    <ChevronRight size={14} />
                    <span className="active">Customers</span>
                </div>
            </div>

            <div className="form-grid" style={{ marginBottom: '30px' }}>
                <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ background: '#eff2fe', padding: '15px', borderRadius: '50%' }}>
                        <Users size={24} color="var(--primary)" />
                    </div>
                    <div>
                        <div style={{ fontSize: '24px', fontWeight: '700' }}>{stats.totalCustomers}</div>
                        <div style={{ fontSize: '14px', color: 'var(--text-body)' }}>Total Customers</div>
                    </div>
                </div>
                <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ background: '#d1fae5', padding: '15px', borderRadius: '50%' }}>
                        <Calendar size={24} color="#10b981" />
                    </div>
                    <div>
                        <div style={{ fontSize: '24px', fontWeight: '700' }}>{stats.recentCustomers}</div>
                        <div style={{ fontSize: '14px', color: 'var(--text-body)' }}>New (Last 7 Days)</div>
                    </div>
                </div>
            </div>

            <div className="table-container">
                <div className="table-control-bar">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Customer List</h3>
                        <p style={{ fontSize: '14px', color: '#64748b' }}>Manage your registered customers.</p>
                    </div>

                    <div style={{ display: 'flex', gap: '15px' }}>
                        <button className="btn-outline">
                            <Download size={16} /> Export <ChevronDown size={14} style={{ marginLeft: '5px' }} />
                        </button>
                    </div>
                </div>

                <div className="table-control-bar" style={{ borderBottom: 'none', paddingBottom: '0' }}>
                    <div className="search-input-group">
                        <Search size={18} color="#64748b" />
                        <input
                            placeholder="Search customers..."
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
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Joined Date</th>
                                <th style={{ textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredCustomers.map(c => (
                                <tr key={c.id}>
                                    <td>
                                        <div className="checkbox-wrapper"></div>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <div style={{ width: '40px', height: '40px', background: '#f1f5f9', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: '600', color: '#64748b' }}>
                                                {c.name.charAt(0).toUpperCase()}
                                            </div>
                                            <span style={{ fontWeight: '500', color: '#1c2434' }}>{c.name}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b' }}>
                                            <Mail size={14} /> {c.email}
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b' }}>
                                            <Phone size={14} /> {c.phone || 'N/A'}
                                        </div>
                                    </td>
                                    <td style={{ color: '#64748b' }}>
                                        {new Date(c.created_at).toLocaleDateString()}
                                    </td>
                                    <td style={{ textAlign: 'right' }}>
                                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                                            <button style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#64748b' }}>
                                                <Edit size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(c.id)}
                                                style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#ef4444' }}
                                            >
                                                <Trash size={16} />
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
    );
};

export default Customers;
