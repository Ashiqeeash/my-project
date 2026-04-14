import React, { useEffect, useState } from 'react';
import api from '../api';
import { Eye, ShoppingBag, Clock, CheckCircle, Truck, Package, ChevronRight, Search, Download, Filter, ChevronDown, Trash } from 'lucide-react';
import ConfirmationModal from '../components/ConfirmationModal';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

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

    const fetchOrders = async () => {
        try {
            const res = await api.get('/orders');
            setOrders(res.data);
        } catch (err) {
            console.error("Error fetching orders:", err);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleDelete = async (id) => {
        openModal({
            title: 'Delete Order',
            message: `Are you sure you want to delete order #${id}? This action cannot be undone.`,
            type: 'danger',
            confirmText: 'Delete',
            onConfirm: async () => {
                try {
                    await api.delete(`/orders/${id}`);
                    fetchOrders();
                } catch (err) {
                    console.error("Error deleting order:", err);
                }
            }
        });
    };

    const updateStatus = async (id, status) => {
        openModal({
            title: 'Update Order Status',
            message: `Update order #${id} status to ${status}?`,
            type: 'confirm',
            confirmText: 'Update',
            onConfirm: async () => {
                try {
                    await api.put(`/orders/${id}/status`, { order_status: status });
                    fetchOrders();
                } catch (err) {
                    console.error("Error updating status:", err);
                }
            }
        });
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Delivered': return { bg: '#eefcf5', color: '#10b981', icon: <CheckCircle size={14} /> };
            case 'Shipped': return { bg: '#eff6ff', color: '#3b82f6', icon: <Truck size={14} /> };
            case 'Packed': return { bg: '#fffbeb', color: '#f59e0b', icon: <Package size={14} /> };
            default: return { bg: '#fef2f2', color: '#ef4444', icon: <Clock size={14} /> };
        }
    };

    const filteredOrders = orders.filter(o =>
        (o.user_name && o.user_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (o.id.toString().includes(searchTerm))
    );

    return (
        <div className="orders-page">
            <div className="page-header">
                <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Orders</h2>
                <div className="breadcrumb">
                    <span>Home</span>
                    <ChevronRight size={14} />
                    <span className="active">Orders</span>
                </div>
            </div>

            <div className="table-container">
                <div className="table-control-bar">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Order List</h3>
                        <p style={{ fontSize: '14px', color: '#64748b' }}>Manage and track all customer purchases</p>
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
                            placeholder="Search orders..."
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
                                <th>Order ID</th>
                                <th>Customer Name</th>
                                <th>Total Amount</th>
                                <th>Order Status</th>
                                <th>Payment Status</th>
                                <th>Order Date</th>
                                <th style={{ textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredOrders.map(o => {
                                const statusInfo = getStatusStyle(o.order_status);
                                return (
                                    <tr key={o.id}>
                                        <td>
                                            <div className="checkbox-wrapper"></div>
                                        </td>
                                        <td><span style={{ fontWeight: '600', color: '#1a1919' }}>#{o.id}</span></td>
                                        <td>
                                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                                                <span style={{ fontWeight: '500' }}>{o.user_name || 'Guest'}</span>
                                                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Customer</span>
                                            </div>
                                        </td>
                                        <td><span style={{ fontWeight: '600' }}>${parseFloat(o.total_amount).toFixed(2)}</span></td>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <div style={{
                                                    background: statusInfo.bg,
                                                    color: statusInfo.color,
                                                    padding: '4px 10px',
                                                    borderRadius: '20px',
                                                    fontSize: '12px',
                                                    fontWeight: '600',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '5px'
                                                }}>
                                                    {statusInfo.icon} {o.order_status}
                                                </div>
                                                <select
                                                    value={o.order_status}
                                                    onChange={(e) => updateStatus(o.id, e.target.value)}
                                                    style={{ border: 'none', background: 'transparent', width: '20px', cursor: 'pointer', opacity: 0 }}
                                                    title="Change Status"
                                                >
                                                    <option value="Pending">Pending</option>
                                                    <option value="Packed">Packed</option>
                                                    <option value="Shipped">Shipped</option>
                                                    <option value="Delivered">Delivered</option>
                                                </select>
                                                <ChevronDown size={14} color="#64748b" style={{ marginLeft: '-20px', pointerEvents: 'none' }} />
                                            </div>
                                        </td>
                                        <td>
                                            <div style={{
                                                padding: '4px 10px',
                                                borderRadius: '4px',
                                                display: 'inline-block',
                                                fontSize: '12px',
                                                fontWeight: '600',
                                                background: o.payment_status === 'Paid' ? '#eefcf5' : '#fffbeb',
                                                color: o.payment_status === 'Paid' ? '#10b981' : '#f59e0b'
                                            }}>
                                                {o.payment_status}
                                            </div>
                                        </td>
                                        <td style={{ color: 'var(--text-secondary)' }}>{new Date(o.created_at).toLocaleDateString()}</td>
                                        <td style={{ textAlign: 'right' }}>
                                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                                                <button style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}>
                                                    <Eye size={18} />
                                                </button>
                                                <button onClick={() => handleDelete(o.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                                                    <Trash size={18} color="#ef4444" />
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

            <ConfirmationModal
                isOpen={modalConfig.isOpen}
                onClose={closeModal}
                onConfirm={modalConfig.onConfirm}
                title={modalConfig.title}
                message={modalConfig.message}
                type={modalConfig.type}
                confirmText={modalConfig.confirmText}
            />
        </div>
    );
};

export default Orders;
