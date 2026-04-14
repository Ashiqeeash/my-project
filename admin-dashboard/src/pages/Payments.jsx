import React, { useState } from 'react';
import { CreditCard, Eye, Download, CheckCircle, Clock } from 'lucide-react';

const Payments = () => {
    const [payments, setPayments] = useState([
        { id: 'PAY-1001', orderId: '#1234', amount: '$120.00', method: 'Credit Card', status: 'Completed', date: '2025-01-20' },
        { id: 'PAY-1002', orderId: '#1235', amount: '$55.50', method: 'PayPal', status: 'Pending', date: '2025-01-21' },
        { id: 'PAY-1003', orderId: '#1236', amount: '$340.00', method: 'Stripe', status: 'Completed', date: '2025-01-22' },
    ]);

    return (
        <div className="payments-page">
            <div className="page-header">
                <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Payments</h2>
                <div className="breadcrumb">
                    <span>Home</span>
                    <span>/</span>
                    <span className="active">Payments</span>
                </div>
            </div>

            <div className="table-container">
                <div className="table-control-bar">
                    <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Recent Transactions</h3>
                    <button className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Download size={16} /> Export
                    </button>
                </div>
                <div style={{ padding: '20px' }}>
                    <table>
                        <thead>
                            <tr>
                                <th>Transaction ID</th>
                                <th>Order ID</th>
                                <th>Amount</th>
                                <th>Method</th>
                                <th>Status</th>
                                <th>Date</th>
                                <th style={{ textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {payments.map(p => (
                                <tr key={p.id}>
                                    <td><span style={{ fontWeight: '600', color: '#1c2434' }}>{p.id}</span></td>
                                    <td>{p.orderId}</td>
                                    <td style={{ fontWeight: '600' }}>{p.amount}</td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                            <CreditCard size={14} /> {p.method}
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{
                                            display: 'flex', alignItems: 'center', gap: '5px',
                                            color: p.status === 'Completed' ? '#10b981' : '#f59e0b',
                                            fontWeight: '600', fontSize: '13px'
                                        }}>
                                            {p.status === 'Completed' ? <CheckCircle size={14} /> : <Clock size={14} />}
                                            {p.status}
                                        </div>
                                    </td>
                                    <td>{p.date}</td>
                                    <td style={{ textAlign: 'right' }}>
                                        <button style={{ border: 'none', background: 'none', cursor: 'pointer' }}><Eye size={16} color="#3c50e0" /></button>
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

export default Payments;
