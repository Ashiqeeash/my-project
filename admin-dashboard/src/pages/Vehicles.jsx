import React, { useState } from 'react';
import { Truck, ChevronRight, Plus, Trash, Edit, CheckCircle, AlertOctagon, Filter, Search, Download } from 'lucide-react';

const Vehicles = () => {
    const [vehicles, setVehicles] = useState([
        { id: 1, type: 'Delivery Van', plate: 'XYZ-1234', capacity: '1000kg', status: 'Active', driver: 'John Doe', image: 'https://images.unsplash.com/photo-1559416523-140ddc3d238c?w=100&h=100&fit=crop' },
        { id: 2, type: 'Heavy Truck', plate: 'ABC-5678', capacity: '5000kg', status: 'Maintenance', driver: '-', image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=100&h=100&fit=crop' },
        { id: 3, type: 'Scooter', plate: 'SCT-9900', capacity: '50kg', status: 'Active', driver: 'Mike Smith', image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=100&h=100&fit=crop' },
    ]);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Active': return 'bg-green-100 text-green-700';
            case 'Maintenance': return 'bg-orange-100 text-orange-700';
            case 'Inactive': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="vehicles-page">
            <div className="page-header">
                <div>
                    <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#1B2559' }}>Fleet Management</h2>
                    <div className="breadcrumb">
                        <span>Logistics</span>
                        <ChevronRight size={14} color="#A3AED0" />
                        <span className="active">Vehicles</span>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button className="btn-outline">
                        <Download size={16} /> Reports
                    </button>
                    <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Plus size={18} /> Add Vehicle
                    </button>
                </div>
            </div>

            {/* Quick Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '30px' }}>
                <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px', marginBottom: 0 }}>
                    <div style={{ background: '#F4F7FE', padding: '15px', borderRadius: '50%' }}>
                        <Truck size={24} color="#4318FF" />
                    </div>
                    <div>
                        <p style={{ color: '#A3AED0', fontSize: '14px', marginBottom: '2px', fontWeight: '500' }}>Total Vehicles</p>
                        <h2 style={{ fontSize: '24px', margin: 0, color: '#1B2559', fontWeight: '700' }}>{vehicles.length}</h2>
                    </div>
                </div>
                <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px', marginBottom: 0 }}>
                    <div style={{ background: '#E6FAF5', padding: '15px', borderRadius: '50%' }}>
                        <CheckCircle size={24} color="#05CD99" />
                    </div>
                    <div>
                        <p style={{ color: '#A3AED0', fontSize: '14px', marginBottom: '2px', fontWeight: '500' }}>Operational</p>
                        <h2 style={{ fontSize: '24px', margin: 0, color: '#1B2559', fontWeight: '700' }}>
                            {vehicles.filter(v => v.status === 'Active').length}
                        </h2>
                    </div>
                </div>
                <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px', marginBottom: 0 }}>
                    <div style={{ background: '#FFF8E1', padding: '15px', borderRadius: '50%' }}>
                        <AlertOctagon size={24} color="#FFB547" />
                    </div>
                    <div>
                        <p style={{ color: '#A3AED0', fontSize: '14px', marginBottom: '2px', fontWeight: '500' }}>Maintenance</p>
                        <h2 style={{ fontSize: '24px', margin: 0, color: '#1B2559', fontWeight: '700' }}>
                            {vehicles.filter(v => v.status === 'Maintenance').length}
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
                            placeholder="Search fleet..."
                        />
                    </div>
                    <button className="btn-outline"><Filter size={16} /> Filter</button>
                </div>

                <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0' }}>
                    <thead>
                        <tr>
                            <th style={{ padding: '20px 30px', textAlign: 'left', color: '#A3AED0', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Vehicle Info</th>
                            <th style={{ padding: '20px 30px', textAlign: 'left', color: '#A3AED0', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Plate Number</th>
                            <th style={{ padding: '20px 30px', textAlign: 'left', color: '#A3AED0', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Capacity</th>
                            <th style={{ padding: '20px 30px', textAlign: 'left', color: '#A3AED0', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Assigned Driver</th>
                            <th style={{ padding: '20px 30px', textAlign: 'left', color: '#A3AED0', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Status</th>
                            <th style={{ padding: '20px 30px', textAlign: 'right', color: '#A3AED0', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {vehicles.map(v => (
                            <tr key={v.id} className="hover:bg-gray-50">
                                <td style={{ padding: '20px 30px', borderBottom: '1px solid #F4F7FE' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                        <div style={{ width: '50px', height: '50px', borderRadius: '10px', overflow: 'hidden', backgroundColor: '#e2e8f0' }}>
                                            {/* In real app use fetch image */}
                                            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <Truck size={20} color="#64748b" />
                                            </div>
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: '700', color: '#1B2559' }}>{v.type}</div>
                                            <div style={{ fontSize: '12px', color: '#A3AED0' }}>Fleet ID: #{v.id + 100}</div>
                                        </div>
                                    </div>
                                </td>
                                <td style={{ padding: '20px 30px', borderBottom: '1px solid #F4F7FE', fontWeight: '600', color: '#1B2559' }}>{v.plate}</td>
                                <td style={{ padding: '20px 30px', borderBottom: '1px solid #F4F7FE', color: '#707EAE' }}>{v.capacity}</td>
                                <td style={{ padding: '20px 30px', borderBottom: '1px solid #F4F7FE', color: '#1B2559' }}>{v.driver}</td>
                                <td style={{ padding: '20px 30px', borderBottom: '1px solid #F4F7FE' }}>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(v.status)}`}>
                                        {v.status}
                                    </span>
                                </td>
                                <td style={{ padding: '20px 30px', borderBottom: '1px solid #F4F7FE', textAlign: 'right' }}>
                                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                                        <button style={{ border: 'none', background: 'none', color: '#4318FF', cursor: 'pointer' }}><Edit size={16} /></button>
                                        <button style={{ border: 'none', background: 'none', color: '#EE5D50', cursor: 'pointer' }}><Trash size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Vehicles;
