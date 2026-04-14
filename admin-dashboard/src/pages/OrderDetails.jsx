import React from 'react';
import { ChevronRight } from 'lucide-react';

const OrderDetails = () => {
    return (
        <div className="order-details-page">
            <div className="page-header">
                <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Order Details</h2>
                <div className="breadcrumb">
                    <span>Home</span>
                    <ChevronRight size={14} />
                    <span className="active">Order Details</span>
                </div>
            </div>

            <div className="card" style={{ textAlign: 'center', padding: '50px' }}>
                <p style={{ color: '#64748b' }}>Select an order from the Orders list to view details here.</p>
                <a href="/orders" className="btn-primary" style={{ display: 'inline-block', marginTop: '20px', textDecoration: 'none' }}>
                    Go to Orders
                </a>
            </div>
        </div>
    );
};

export default OrderDetails;
