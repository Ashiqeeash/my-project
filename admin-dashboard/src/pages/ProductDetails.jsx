import React from 'react';
import { ChevronRight } from 'lucide-react';

const ProductDetails = () => {
    return (
        <div className="product-details-page">
            <div className="page-header">
                <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Product Details</h2>
                <div className="breadcrumb">
                    <span>Home</span>
                    <ChevronRight size={14} />
                    <span className="active">Product Details</span>
                </div>
            </div>

            <div className="card" style={{ textAlign: 'center', padding: '50px' }}>
                <p style={{ color: '#64748b' }}>Select a product from the Products list to view details here.</p>
                <a href="/products" className="btn-primary" style={{ display: 'inline-block', marginTop: '20px', textDecoration: 'none' }}>
                    Go to Products
                </a>
            </div>
        </div>
    );
};

export default ProductDetails;
