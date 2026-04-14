import React, { useEffect, useState } from 'react';
import api from '../api';
import { Package, ChevronRight, AlertTriangle, CheckCircle, Search, Download, Filter, ChevronDown } from 'lucide-react';

const Inventory = () => {
    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await api.get('/products');
                setProducts(res.data);
            } catch (err) {
                console.error("Error fetching inventory:", err);
            }
        };
        fetchProducts();
    }, []);

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="inventory-page">
            <div className="page-header">
                <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Inventory</h2>
                <div className="breadcrumb">
                    <span>Home</span>
                    <ChevronRight size={14} />
                    <span className="active">Inventory</span>
                </div>
            </div>

            <div className="table-container">
                <div className="table-control-bar">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Inventory List</h3>
                        <p style={{ fontSize: '14px', color: '#64748b' }}>Track detailed stock levels.</p>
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
                            placeholder="Search inventory..."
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
                                <th>Product Name</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Stock Quantity</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredProducts.map(p => {
                                const isLowStock = p.stock < 10;
                                return (
                                    <tr key={p.id}>
                                        <td>
                                            <div className="checkbox-wrapper"></div>
                                        </td>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                {p.image ? (
                                                    <img src={`http://127.0.0.1:5000/uploads/${p.image}`} width="40" height="40" style={{ borderRadius: '4px', objectFit: 'cover' }} />
                                                ) : (
                                                    <div style={{ width: '40px', height: '40px', background: '#f1f5f9', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                        <Package size={20} color="var(--primary)" />
                                                    </div>
                                                )}
                                                <span style={{ fontWeight: '500', color: '#1c2434' }}>{p.name}</span>
                                            </div>
                                        </td>
                                        <td style={{ color: '#64748b' }}>{p.category_name}</td>
                                        <td style={{ fontWeight: '600', color: '#1c2434' }}>${parseFloat(p.price).toFixed(2)}</td>
                                        <td>
                                            <span style={{ fontWeight: '600', color: isLowStock ? '#dc2626' : '#1c2434' }}>
                                                {p.stock} units
                                            </span>
                                        </td>
                                        <td>
                                            <div style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '6px',
                                                padding: '4px 10px',
                                                borderRadius: '20px',
                                                fontSize: '12px',
                                                fontWeight: '600',
                                                background: isLowStock ? '#fef2f2' : '#f0fdf4',
                                                color: isLowStock ? '#ef4444' : '#16a34a'
                                            }}>
                                                {isLowStock ? <AlertTriangle size={14} /> : <CheckCircle size={14} />}
                                                {isLowStock ? 'Low Stock' : 'In Stock'}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Inventory;
