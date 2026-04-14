import React, { useEffect, useState } from 'react';
import { Truck, ChevronRight, Plus, Trash, Edit, Phone, MapPin, Search, Filter, Download } from 'lucide-react';

const Drivers = () => {
    // Placeholder data - In real app, fetch from API
    const [drivers, setDrivers] = useState([
        { id: 1, name: 'John Doe', phone: '+1 234 567 890', status: 'Available', vehicle: 'Van #101', trips: 45, rating: 4.8 },
        { id: 2, name: 'Mike Smith', phone: '+1 987 654 321', status: 'On Delivery', vehicle: 'Truck #205', trips: 32, rating: 4.9 },
        { id: 3, name: 'Sarah Wilson', phone: '+1 555 123 456', status: 'Inactive', vehicle: '-', trips: 12, rating: 4.5 },
    ]);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Available': return 'bg-green-100 text-green-700';
            case 'On Delivery': return 'bg-blue-100 text-blue-700';
            case 'Inactive': return 'bg-gray-100 text-gray-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="drivers-page">
            <div className="page-header">
                <div>
                    <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#1B2559' }}>Drivers Management</h2>
                    <div className="breadcrumb">
                        <span>Logistics</span>
                        <ChevronRight size={14} />
                        <span className="active">Drivers</span>
                    </div>
                </div>
                <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Plus size={18} /> Add Driver
                </button>
            </div>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '30px' }}>
                <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px', marginBottom: 0 }}>
                    <div style={{ background: '#F4F7FE', padding: '15px', borderRadius: '50%' }}>
                        <Truck size={24} color="#4318FF" />
                    </div>
                    <div>
                        <p style={{ color: '#A3AED0', fontSize: '14px', marginBottom: '2px', fontWeight: '500' }}>Total Drivers</p>
                        <h2 style={{ fontSize: '24px', margin: 0, color: '#1B2559', fontWeight: '700' }}>{drivers.length}</h2>
                    </div>
                </div>
                <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px', marginBottom: 0 }}>
                    <div style={{ background: '#E6FAF5', padding: '15px', borderRadius: '50%' }}>
                        <MapPin size={24} color="#05CD99" />
                    </div>
                    <div>
                        <p style={{ color: '#A3AED0', fontSize: '14px', marginBottom: '2px', fontWeight: '500' }}>Active Now</p>
                        <h2 style={{ fontSize: '24px', margin: 0, color: '#1B2559', fontWeight: '700' }}>
                            {drivers.filter(d => d.status === 'On Delivery').length}
                        </h2>
                    </div>
                </div>
                <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px', marginBottom: 0 }}>
                    <div style={{ background: '#FFF8E1', padding: '15px', borderRadius: '50%' }}>
                        <Phone size={24} color="#FFB547" />
                    </div>
                    <div>
                        <p style={{ color: '#A3AED0', fontSize: '14px', marginBottom: '2px', fontWeight: '500' }}>Support Requests</p>
                        <h2 style={{ fontSize: '24px', margin: 0, color: '#1B2559', fontWeight: '700' }}>2</h2>
                    </div>
                </div>
            </div>

            <div className="table-container">
                <div className="table-control-bar">
                    <div className="search-input-group" style={{ background: '#F4F7FE', borderRadius: '30px', padding: '10px 20px', display: 'flex', alignItems: 'center' }}>
                        <Search size={18} color="#A3AED0" />
                        <input
                            style={{ border: 'none', background: 'transparent', outline: 'none', marginLeft: '10px', width: '200px', color: '#1B2559' }}
                            placeholder="Search drivers..."
                        />
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button className="btn-outline"><Filter size={16} /> Filter</button>
                        <button className="btn-outline"><Download size={16} /> Export</button>
                    </div>
                </div>

                <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0' }}>
                    <thead>
                        <tr>
                            <th style={{ padding: '20px 30px', textAlign: 'left', color: '#A3AED0', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Name</th>
                            <th style={{ padding: '20px 30px', textAlign: 'left', color: '#A3AED0', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Contact</th>
                            <th style={{ padding: '20px 30px', textAlign: 'left', color: '#A3AED0', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Vehicle</th>
                            <th style={{ padding: '20px 30px', textAlign: 'left', color: '#A3AED0', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Trips</th>
                            <th style={{ padding: '20px 30px', textAlign: 'left', color: '#A3AED0', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Status</th>
                            <th style={{ padding: '20px 30px', textAlign: 'right', color: '#A3AED0', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {drivers.map(d => (
                            <tr key={d.id} className="hover:bg-gray-50">
                                <td style={{ padding: '20px 30px', borderBottom: '1px solid #F4F7FE', fontWeight: '600', color: '#1B2559' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#E0E5F2', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#4318FF' }}>
                                            {d.name.charAt(0)}
                                        </div>
                                        {d.name}
                                    </div>
                                </td>
                                <td style={{ padding: '20px 30px', borderBottom: '1px solid #F4F7FE', color: '#707EAE' }}>{d.phone}</td>
                                <td style={{ padding: '20px 30px', borderBottom: '1px solid #F4F7FE', color: '#1B2559' }}>{d.vehicle}</td>
                                <td style={{ padding: '20px 30px', borderBottom: '1px solid #F4F7FE', color: '#1B2559', fontWeight: '600' }}>{d.trips}</td>
                                <td style={{ padding: '20px 30px', borderBottom: '1px solid #F4F7FE' }}>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(d.status)}`}>
                                        {d.status}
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

export default Drivers;
