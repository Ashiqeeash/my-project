import React, { useEffect, useState } from 'react';
import api from '../api';
import { Truck, MapPin, Search, Trash, Package, Filter, Download, ArrowRight, ChevronRight } from 'lucide-react';
import ConfirmationModal from '../components/ConfirmationModal';

const Deliveries = () => {
    const [deliveries, setDeliveries] = useState([]);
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

    const fetchDeliveries = async () => {
        try {
            const res = await api.get('/deliveries');
            setDeliveries(res.data);
        } catch (err) {
            console.error("Error fetching deliveries:", err);
        }
    };

    useEffect(() => {
        fetchDeliveries();
    }, []);

    const handleUpdate = (id, status, tracking) => {
        openModal({
            title: 'Update Delivery Status',
            message: `Are you sure you want to update the status to ${status}?`,
            type: 'confirm',
            confirmText: 'Update',
            onConfirm: async () => {
                try {
                    await api.put(`/deliveries/${id}`, { delivery_status: status, tracking_number: tracking });
                    fetchDeliveries();
                } catch (err) {
                    console.error("Error updating delivery:", err);
                }
            }
        });
    };

    const handleDelete = (id) => {
        openModal({
            title: 'Delete Shipment',
            message: 'Are you sure you want to delete this shipment record? This action cannot be undone.',
            type: 'danger',
            confirmText: 'Delete',
            onConfirm: async () => {
                try {
                    await api.delete(`/deliveries/${id}`);
                    fetchDeliveries();
                } catch (err) {
                    console.error("Error deleting delivery:", err);
                }
            }
        });
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Delivered': return { bg: '#E6FAF5', color: '#05CD99' };
            case 'In Transit': return { bg: '#F4F7FE', color: '#4318FF' };
            default: return { bg: '#FFF8E1', color: '#FFB547' };
        }
    };

    return (
        <div className="shipments-page">
            <div className="page-header">
                <div>
                    <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#1B2559' }}>Shipments</h2>
                    <div className="breadcrumb">
                        <span>Logistics</span>
                        <ChevronRight size={14} color="#A3AED0" />
                        <span className="active">Shipments</span>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button className="btn-outline">
                        <Download size={16} /> Reports
                    </button>
                    <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <ArrowRight size={18} /> Schedule Pickup
                    </button>
                </div>
            </div>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '30px' }}>
                <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px', marginBottom: 0 }}>
                    <div style={{ background: '#F4F7FE', padding: '15px', borderRadius: '50%' }}>
                        <Package size={24} color="#4318FF" />
                    </div>
                    <div>
                        <p style={{ color: '#A3AED0', fontSize: '14px', marginBottom: '2px', fontWeight: '500' }}>Total Shipments</p>
                        <h2 style={{ fontSize: '24px', margin: 0, color: '#1B2559', fontWeight: '700' }}>{deliveries.length}</h2>
                    </div>
                </div>
                <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px', marginBottom: 0 }}>
                    <div style={{ background: '#E6FAF5', padding: '15px', borderRadius: '50%' }}>
                        <Truck size={24} color="#05CD99" />
                    </div>
                    <div>
                        <p style={{ color: '#A3AED0', fontSize: '14px', marginBottom: '2px', fontWeight: '500' }}>In Transit</p>
                        <h2 style={{ fontSize: '24px', margin: 0, color: '#1B2559', fontWeight: '700' }}>
                            {deliveries.filter(d => d.delivery_status === 'In Transit').length}
                        </h2>
                    </div>
                </div>
                <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px', marginBottom: 0 }}>
                    <div style={{ background: '#FFF8E1', padding: '15px', borderRadius: '50%' }}>
                        <MapPin size={24} color="#FFB547" />
                    </div>
                    <div>
                        <p style={{ color: '#A3AED0', fontSize: '14px', marginBottom: '2px', fontWeight: '500' }}>Pending</p>
                        <h2 style={{ fontSize: '24px', margin: 0, color: '#1B2559', fontWeight: '700' }}>
                            {deliveries.filter(d => d.delivery_status === 'Assigned').length}
                        </h2>
                    </div>
                </div>
            </div>

            <div className="table-container">
                <div className="table-control-bar">
                    <div className="search-input-group" style={{ background: '#F4F7FE', borderRadius: '30px', padding: '10px 20px', display: 'flex', alignItems: 'center' }}>
                        <Search size={18} color="#A3AED0" />
                        <input
                            style={{ border: 'none', background: 'transparent', outline: 'none', marginLeft: '10px', width: '200px', color: '#1B2559' }}
                            placeholder="Search by Order ID..."
                        />
                    </div>
                    <button className="btn-outline"><Filter size={16} /> Filter</button>
                </div>

                <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0' }}>
                    <thead>
                        <tr>
                            <th style={{ padding: '20px 30px', textAlign: 'left', color: '#A3AED0', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Order ID</th>
                            <th style={{ padding: '20px 30px', textAlign: 'left', color: '#A3AED0', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Tracking Number</th>
                            <th style={{ padding: '20px 30px', textAlign: 'left', color: '#A3AED0', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Update Status</th>
                            <th style={{ padding: '20px 30px', textAlign: 'left', color: '#A3AED0', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Current Status</th>
                            <th style={{ padding: '20px 30px', textAlign: 'right', color: '#A3AED0', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {deliveries.map(d => {
                            const statusStyle = getStatusStyle(d.delivery_status);
                            return (
                                <tr key={d.id} className="hover:bg-gray-50">
                                    <td style={{ padding: '20px 30px', borderBottom: '1px solid #F4F7FE', color: '#4318FF', fontWeight: '700' }}>#{d.order_id}</td>
                                    <td style={{ padding: '20px 30px', borderBottom: '1px solid #F4F7FE' }}>
                                        <div style={{ position: 'relative', width: '200px' }}>
                                            <MapPin size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#A3AED0' }} />
                                            <input
                                                type="text"
                                                defaultValue={d.tracking_number}
                                                placeholder="Enter Tracking ID"
                                                onBlur={(e) => handleUpdate(d.id, d.delivery_status, e.target.value)}
                                                style={{ fontSize: '13px', paddingLeft: '30px', width: '100%', border: '1px solid #E0E5F2', borderRadius: '8px', padding: '8px 8px 8px 30px', outline: 'none' }}
                                            />
                                        </div>
                                    </td>
                                    <td style={{ padding: '20px 30px', borderBottom: '1px solid #F4F7FE' }}>
                                        <select
                                            value={d.delivery_status}
                                            onChange={(e) => handleUpdate(d.id, e.target.value, d.tracking_number)}
                                            style={{ padding: '8px', fontSize: '13px', borderRadius: '8px', border: '1px solid #E0E5F2', outline: 'none', color: '#1B2559' }}
                                        >
                                            <option value="Assigned">Assigned</option>
                                            <option value="In Transit">In Transit</option>
                                            <option value="Delivered">Delivered</option>
                                        </select>
                                    </td>
                                    <td style={{ padding: '20px 30px', borderBottom: '1px solid #F4F7FE' }}>
                                        <span style={{
                                            padding: '4px 12px',
                                            borderRadius: '20px',
                                            fontSize: '12px',
                                            fontWeight: '700',
                                            background: statusStyle.bg,
                                            color: statusStyle.color
                                        }}>
                                            {d.delivery_status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '20px 30px', borderBottom: '1px solid #F4F7FE', textAlign: 'right' }}>
                                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                                            <button style={{ background: 'none', border: 'none', color: '#A3AED0', cursor: 'pointer' }}><Search size={18} /></button>
                                            <button onClick={() => handleDelete(d.id)} style={{ background: 'none', border: 'none', color: '#EE5D50', cursor: 'pointer' }}><Trash size={18} /></button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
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



export default Deliveries;
