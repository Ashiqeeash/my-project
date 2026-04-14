import React, { useEffect, useState } from 'react';
import { Truck, MapPin, Users, Package, ChevronRight } from 'lucide-react';
import api from '../api'; // You might need new stats endpoint later

const LogisticsDashboard = () => {
    // Placeholder stats
    const stats = {
        activeShipments: 12,
        availableDrivers: 5,
        totalVehicles: 8,
        pendingDeliveries: 4
    };

    return (
        <div className="logistics-dashboard">
            <div className="page-header">
                <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Logistics Dashboard</h2>
                <div className="breadcrumb">
                    <span>Home</span>
                    <ChevronRight size={14} />
                    <span>Logistics</span>
                    <ChevronRight size={14} />
                    <span className="active">Dashboard</span>
                </div>
            </div>

            <div className="form-grid" style={{ marginBottom: '30px' }}>
                <StatCard icon={<Truck />} label="Active Shipments" value={stats.activeShipments} color="#3c50e0" bg="#eff2fe" />
                <StatCard icon={<Users />} label="Available Drivers" value={stats.availableDrivers} color="#10b981" bg="#d1fae5" />
                <StatCard icon={<Truck />} label="Total Vehicles" value={stats.totalVehicles} color="#f59e0b" bg="#fef3c7" />
                <StatCard icon={<Package />} label="Pending Deliveries" value={stats.pendingDeliveries} color="#ef4444" bg="#fee2e2" />
            </div>

            <div className="card">
                <div className="card-title">Live Overview</div>
                <div style={{ height: '300px', background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
                    <div style={{ textAlign: 'center' }}>
                        <MapPin size={40} style={{ marginBottom: '10px' }} />
                        <p>Map View Placeholder</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ icon, label, value, color, bg }) => (
    <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '0' }}>
        <div style={{ background: bg, padding: '15px', borderRadius: '50%', color: color }}>
            {icon}
        </div>
        <div>
            <div style={{ fontSize: '24px', fontWeight: '700' }}>{value}</div>
            <div style={{ fontSize: '14px', color: 'var(--text-body)' }}>{label}</div>
        </div>
    </div>
);

export default LogisticsDashboard;
