import React from 'react';
import { FileBarChart, Download, Calendar } from 'lucide-react';

const Reports = () => {
    return (
        <div className="reports-page">
            <div className="page-header">
                <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Reports</h2>
                <div className="breadcrumb">
                    <span>Home</span>
                    <span>/</span>
                    <span className="active">Reports</span>
                </div>
            </div>

            <div className="form-grid">
                <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                        <h4 style={{ fontSize: '16px', marginBottom: '5px' }}>Sales Report</h4>
                        <p style={{ fontSize: '13px', color: '#64748b' }}>Monthly sales analysis</p>
                    </div>
                    <button className="btn-outline"><Download size={16} /></button>
                </div>
                <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                        <h4 style={{ fontSize: '16px', marginBottom: '5px' }}>User Growth</h4>
                        <p style={{ fontSize: '13px', color: '#64748b' }}>New user registrations</p>
                    </div>
                    <button className="btn-outline"><Download size={16} /></button>
                </div>
                <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                        <h4 style={{ fontSize: '16px', marginBottom: '5px' }}>Inventory Value</h4>
                        <p style={{ fontSize: '13px', color: '#64748b' }}>Current stock valuation</p>
                    </div>
                    <button className="btn-outline"><Download size={16} /></button>
                </div>
                <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                        <h4 style={{ fontSize: '16px', marginBottom: '5px' }}>Logistics Performance</h4>
                        <p style={{ fontSize: '13px', color: '#64748b' }}>Delivery times & efficiency</p>
                    </div>
                    <button className="btn-outline"><Download size={16} /></button>
                </div>
            </div>

            <div className="card" style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', flexDirection: 'column', gap: '15px' }}>
                <FileBarChart size={48} />
                <p>Select a report type above to generic detailed analytics.</p>
            </div>
        </div>
    );
};

export default Reports;
