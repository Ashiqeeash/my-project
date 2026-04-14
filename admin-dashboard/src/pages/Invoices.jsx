import React, { useState, useEffect } from 'react';
import api from '../api';
import {
    FileText, Download, Eye, Search, Filter, Printer, ChevronRight,
    Plus, Trash, ChevronDown, CheckCircle, XCircle
} from 'lucide-react';
import ConfirmationModal from '../components/ConfirmationModal';

const Invoices = () => {
    const [view, setView] = useState('list'); // 'list', 'create', 'view'
    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedInvoice, setSelectedInvoice] = useState(null);

    // For Creation
    const [products, setProducts] = useState([]);
    const [newInvoice, setNewInvoice] = useState({
        customer_name: '',
        customer_email: '',
        customer_phone: '',
        shipping_address: '',
        payment_method: 'Card',
        items: []
    });
    const [currentItem, setCurrentItem] = useState({ product_id: '', quantity: 1 });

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

    useEffect(() => {
        fetchInvoices();
        fetchProducts();
    }, []);

    const fetchInvoices = async () => {
        try {
            const response = await api.get('/invoices');
            setInvoices(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching invoices:', error);
            setLoading(false);
        }
    };

    const fetchProducts = async () => {
        try {
            const response = await api.get('/products');
            setProducts(response.data);
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    };

    const fetchInvoiceDetails = async (id) => {
        try {
            const response = await api.get(`/invoices/${id}`);
            setSelectedInvoice(response.data);
            setView('view');
        } catch (error) {
            console.error('Error fetching invoice details:', error);
        }
    };

    const handleCreateInvoice = (e) => {
        e.preventDefault();
        if (newInvoice.items.length === 0) {
            alert('Please add at least one item.');
            return;
        }

        openModal({
            title: 'Generate Invoice',
            message: `Are you sure you want to generate an invoice for ${newInvoice.customer_name}? Total amount: $${calculateTotal()}`,
            type: 'confirm',
            confirmText: 'Generate',
            onConfirm: async () => {
                try {
                    await api.post('/invoices', newInvoice);
                    setView('list');
                    fetchInvoices();
                    setNewInvoice({
                        customer_name: '',
                        customer_email: '',
                        customer_phone: '',
                        shipping_address: '',
                        payment_method: 'Card',
                        items: []
                    });
                } catch (error) {
                    console.error('Error creating invoice:', error);
                    alert('Failed to create invoice.');
                }
            }
        });
    };

    const addItem = () => {
        if (!currentItem.product_id) return;
        const product = products.find(p => p.id === parseInt(currentItem.product_id));
        if (!product) return;

        const newItem = {
            product_id: product.id,
            name: product.name,
            price: parseFloat(product.price),
            quantity: parseInt(currentItem.quantity),
            total: parseFloat(product.price) * parseInt(currentItem.quantity)
        };

        setNewInvoice(prev => ({
            ...prev,
            items: [...prev.items, newItem]
        }));
        setCurrentItem({ product_id: '', quantity: 1 });
    };

    const removeItem = (index) => {
        setNewInvoice(prev => ({
            ...prev,
            items: prev.items.filter((_, i) => i !== index)
        }));
    };

    const filteredInvoices = invoices.filter(inv =>
        inv.id.toString().includes(searchTerm) ||
        inv.customer_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inv.customer_email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Paid': return <span className="badge-success">Paid</span>;
            case 'Pending': return <span className="badge-warning" style={{ backgroundColor: '#FFF8E1', color: '#FFB547', padding: '6px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: '700' }}>Pending</span>;
            case 'Failed': return <span className="badge-danger">Failed</span>;
            default: return <span style={{ backgroundColor: '#F4F7FE', color: '#A3AED0', padding: '6px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: '700' }}>{status}</span>;
        }
    };

    const handlePrint = () => {
        window.print();
    };

    // Calculate total for new invoice form
    const calculateTotal = () => {
        return newInvoice.items.reduce((sum, item) => sum + item.total, 0).toFixed(2);
    };

    return (
        <div className="invoices-page">
            <div className="page-header">
                <div>
                    <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#1B2559' }}>
                        {view === 'list' && 'Invoices'}
                        {view === 'create' && 'Create Invoice'}
                        {view === 'view' && 'Invoice Details'}
                    </h2>
                    <div className="breadcrumb">
                        <span onClick={() => setView('list')} style={{ cursor: 'pointer' }}>Home</span>
                        <ChevronRight size={14} />
                        <span className="active" style={{ textTransform: 'capitalize' }}>{view}</span>
                    </div>
                </div>
                {view !== 'list' && (
                    <button
                        onClick={() => setView('list')}
                        className="btn-outline"
                    >
                        Back to List
                    </button>
                )}
            </div>

            {/* LIST VIEW */}
            {view === 'list' && (
                <>
                    {/* Stats Cards */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '30px' }}>
                        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '20px', marginBottom: '0' }}>
                            <div style={{ background: '#F4F7FE', padding: '15px', borderRadius: '50%' }}>
                                <FileText size={24} color="#4318FF" />
                            </div>
                            <div>
                                <p style={{ color: '#A3AED0', fontSize: '14px', marginBottom: '2px', fontWeight: '500' }}>Total Invoiced</p>
                                <h2 style={{ fontSize: '24px', margin: 0, color: '#1B2559', fontWeight: '700' }}>
                                    ${invoices.reduce((acc, inv) => acc + parseFloat(inv.total_amount || 0), 0).toFixed(2)}
                                </h2>
                            </div>
                        </div>

                        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '20px', marginBottom: '0' }}>
                            <div style={{ background: '#E6FAF5', padding: '15px', borderRadius: '50%' }}>
                                <CheckCircle size={24} color="#05CD99" />
                            </div>
                            <div>
                                <p style={{ color: '#A3AED0', fontSize: '14px', marginBottom: '2px', fontWeight: '500' }}>Collected</p>
                                <h2 style={{ fontSize: '24px', margin: 0, color: '#1B2559', fontWeight: '700' }}>
                                    ${invoices.filter(i => i.payment_status === 'Paid').reduce((acc, inv) => acc + parseFloat(inv.total_amount || 0), 0).toFixed(2)}
                                </h2>
                            </div>
                        </div>

                        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '20px', marginBottom: '0' }}>
                            <div style={{ background: '#FFF8E1', padding: '15px', borderRadius: '50%' }}>
                                <ClockIcon size={24} color="#FFB547" />
                            </div>
                            <div>
                                <p style={{ color: '#A3AED0', fontSize: '14px', marginBottom: '2px', fontWeight: '500' }}>Pending</p>
                                <h2 style={{ fontSize: '24px', margin: 0, color: '#1B2559', fontWeight: '700' }}>
                                    ${invoices.filter(i => i.payment_status === 'Pending').reduce((acc, inv) => acc + parseFloat(inv.total_amount || 0), 0).toFixed(2)}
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
                                    placeholder="Search invoices..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <button className="btn-outline">
                                    <Filter size={16} /> Filter
                                </button>
                                <button className="btn-outline">
                                    <Download size={16} /> Export
                                </button>
                                <button
                                    className="btn-primary"
                                    onClick={() => setView('create')}
                                    style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                                >
                                    <Plus size={18} /> New Invoice
                                </button>
                            </div>
                        </div>

                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0' }}>
                                <thead>
                                    <tr>
                                        <th style={{ padding: '20px 30px', borderBottom: '1px solid #E0E5F2', textAlign: 'left', color: '#A3AED0', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>ID</th>
                                        <th style={{ padding: '20px 30px', borderBottom: '1px solid #E0E5F2', textAlign: 'left', color: '#A3AED0', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Customer</th>
                                        <th style={{ padding: '20px 30px', borderBottom: '1px solid #E0E5F2', textAlign: 'left', color: '#A3AED0', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Amount</th>
                                        <th style={{ padding: '20px 30px', borderBottom: '1px solid #E0E5F2', textAlign: 'left', color: '#A3AED0', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Date</th>
                                        <th style={{ padding: '20px 30px', borderBottom: '1px solid #E0E5F2', textAlign: 'left', color: '#A3AED0', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Status</th>
                                        <th style={{ padding: '20px 30px', borderBottom: '1px solid #E0E5F2', textAlign: 'right', color: '#A3AED0', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {loading ? (
                                        <tr><td colSpan="6" style={{ padding: '30px', textAlign: 'center', color: '#A3AED0' }}>Loading invoices...</td></tr>
                                    ) : filteredInvoices.map((inv) => (
                                        <tr key={inv.id} style={{ cursor: 'pointer', transition: '0.2s' }} className="hover:bg-gray-50" onClick={() => fetchInvoiceDetails(inv.id)}>
                                            <td style={{ padding: '20px 30px', borderBottom: '1px solid #F4F7FE', color: '#4318FF', fontWeight: '700' }}>#{inv.id}</td>
                                            <td style={{ padding: '20px 30px', borderBottom: '1px solid #F4F7FE' }}>
                                                <div style={{ fontWeight: '700', color: '#1B2559' }}>{inv.customer_name || 'Guest'}</div>
                                                <div style={{ fontSize: '12px', color: '#A3AED0' }}>{inv.customer_email}</div>
                                            </td>
                                            <td style={{ padding: '20px 30px', borderBottom: '1px solid #F4F7FE', fontWeight: '700', color: '#1B2559' }}>${parseFloat(inv.total_amount).toFixed(2)}</td>
                                            <td style={{ padding: '20px 30px', borderBottom: '1px solid #F4F7FE', color: '#A3AED0' }}>{new Date(inv.created_at).toLocaleDateString()}</td>
                                            <td style={{ padding: '20px 30px', borderBottom: '1px solid #F4F7FE' }}>{getStatusBadge(inv.payment_status)}</td>
                                            <td style={{ padding: '20px 30px', borderBottom: '1px solid #F4F7FE', textAlign: 'right' }}>
                                                <button style={{ background: 'none', border: 'none', color: '#A3AED0', cursor: 'pointer' }}>
                                                    <Eye size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            )}

            {/* CREATE VIEW */}
            {view === 'create' && (
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
                    <div className="card">
                        <h3 className="card-title">Customer Details</h3>
                        <div className="form-grid">
                            <div className="form-group">
                                <label className="label">Customer Name</label>
                                <input className="input" placeholder="Full Name" value={newInvoice.customer_name} onChange={e => setNewInvoice({ ...newInvoice, customer_name: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label className="label">Email Address</label>
                                <input className="input" placeholder="email@example.com" value={newInvoice.customer_email} onChange={e => setNewInvoice({ ...newInvoice, customer_email: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label className="label">Phone Number</label>
                                <input className="input" placeholder="+1 234 567 890" value={newInvoice.customer_phone} onChange={e => setNewInvoice({ ...newInvoice, customer_phone: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label className="label">Payment Method</label>
                                <select className="select" value={newInvoice.payment_method} onChange={e => setNewInvoice({ ...newInvoice, payment_method: e.target.value })}>
                                    <option value="Card">Credit Card</option>
                                    <option value="COD">Cash on Delivery (COD)</option>
                                    <option value="PayPal">PayPal</option>
                                </select>
                            </div>
                            <div className="form-group-full">
                                <label className="label">Shipping/Billing Address</label>
                                <textarea className="textarea" rows="3" placeholder="Enter full address" value={newInvoice.shipping_address} onChange={e => setNewInvoice({ ...newInvoice, shipping_address: e.target.value })} />
                            </div>
                        </div>

                        <h3 className="card-title" style={{ marginTop: '30px' }}>Items</h3>
                        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                            <select className="select" style={{ flex: 1 }} value={currentItem.product_id} onChange={e => setCurrentItem({ ...currentItem, product_id: e.target.value })}>
                                <option value="">Select Product...</option>
                                {products.map(p => (
                                    <option key={p.id} value={p.id}>{p.name} - ${parseFloat(p.price).toFixed(2)}</option>
                                ))}
                            </select>
                            <input className="input" type="number" style={{ width: '100px' }} min="1" value={currentItem.quantity} onChange={e => setCurrentItem({ ...currentItem, quantity: e.target.value })} />
                            <button className="btn-primary" onClick={addItem}>Add</button>
                        </div>

                        <table style={{ width: '100%' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid #E0E5F2' }}>
                                    <th style={{ textAlign: 'left', padding: '10px', color: '#A3AED0', fontSize: '12px' }}>PRODUCT</th>
                                    <th style={{ textAlign: 'center', padding: '10px', color: '#A3AED0', fontSize: '12px' }}>QTY</th>
                                    <th style={{ textAlign: 'right', padding: '10px', color: '#A3AED0', fontSize: '12px' }}>PRICE</th>
                                    <th style={{ textAlign: 'right', padding: '10px', color: '#A3AED0', fontSize: '12px' }}>TOTAL</th>
                                    <th style={{ textAlign: 'center', padding: '10px', color: '#A3AED0', fontSize: '12px' }}>ACTION</th>
                                </tr>
                            </thead>
                            <tbody>
                                {newInvoice.items.length === 0 ? (
                                    <tr><td colSpan="5" style={{ padding: '20px', textAlign: 'center', color: '#A3AED0' }}>No items added yet</td></tr>
                                ) : (
                                    newInvoice.items.map((item, idx) => (
                                        <tr key={idx} style={{ borderBottom: '1px solid #F4F7FE' }}>
                                            <td style={{ padding: '15px 10px', fontWeight: '600' }}>{item.name}</td>
                                            <td style={{ padding: '15px 10px', textAlign: 'center' }}>{item.quantity}</td>
                                            <td style={{ padding: '15px 10px', textAlign: 'right' }}>${item.price.toFixed(2)}</td>
                                            <td style={{ padding: '15px 10px', textAlign: 'right', fontWeight: '700' }}>${item.total.toFixed(2)}</td>
                                            <td style={{ padding: '15px 10px', textAlign: 'center' }}>
                                                <Trash size={16} color="#EE5D50" style={{ cursor: 'pointer' }} onClick={() => removeItem(idx)} />
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="card" style={{ height: 'fit-content' }}>
                        <h3 className="card-title">Summary</h3>
                        <div style={{ marginBottom: '20px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', color: '#A3AED0', fontSize: '14px' }}>
                                <span>Subtotal</span>
                                <span>${calculateTotal()}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', color: '#A3AED0', fontSize: '14px' }}>
                                <span>Tax (0%)</span>
                                <span>$0.00</span>
                            </div>
                            <div style={{ borderTop: '1px solid #E0E5F2', margin: '15px 0' }}></div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: '700', color: '#1B2559' }}>
                                <span>Total</span>
                                <span>${calculateTotal()}</span>
                            </div>
                        </div>
                        <button className="btn-primary" style={{ width: '100%' }} onClick={handleCreateInvoice}>
                            Generate Invoice
                        </button>
                    </div>
                </div>
            )}

            {/* VIEW DETAILS */}
            {view === 'view' && selectedInvoice && (
                <div className="card" style={{ maxWidth: '800px', margin: '0 auto', padding: '50px' }}>
                    <div id="printable-area">
                        {/* ... (existing invoice view content) ... */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '40px' }}>
                            <div>
                                <h1 style={{ fontSize: '26px', fontWeight: '800', color: '#4318FF', marginBottom: '5px' }}>VEGBEA</h1>
                                <p style={{ color: '#A3AED0', fontSize: '13px' }}>123 Organic Lane, Fresh City</p>
                                <p style={{ color: '#A3AED0', fontSize: '13px' }}>contact@vegbea.com</p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#1B2559' }}>INVOICE</h2>
                                <p style={{ color: '#4318FF', fontWeight: '500' }}>#{selectedInvoice.id}</p>
                                <p style={{ color: '#A3AED0', fontSize: '13px', marginTop: '5px' }}>Date: {new Date(selectedInvoice.created_at).toLocaleDateString()}</p>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginBottom: '40px', paddingBottom: '30px', borderBottom: '1px solid #E0E5F2' }}>
                            <div>
                                <h4 style={{ fontSize: '12px', color: '#A3AED0', textTransform: 'uppercase', marginBottom: '10px', letterSpacing: '1px' }}>Bill To</h4>
                                <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#1B2559', marginBottom: '5px' }}>{selectedInvoice.customer_name}</h3>
                                <p style={{ color: '#707EAE', fontSize: '14px' }}>{selectedInvoice.customer_email}</p>
                                <p style={{ color: '#707EAE', fontSize: '14px' }}>{selectedInvoice.shipping_address}</p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <h4 style={{ fontSize: '12px', color: '#A3AED0', textTransform: 'uppercase', marginBottom: '10px', letterSpacing: '1px' }}>Payment Info</h4>
                                <p style={{ color: '#1B2559', fontWeight: '600' }}>Method: <span style={{ fontWeight: '400' }}>{selectedInvoice.payment?.payment_method}</span></p>
                                <p style={{ color: '#1B2559', fontWeight: '600' }}>Status: {getStatusBadge(selectedInvoice.payment_status)}</p>
                            </div>
                        </div>

                        <table style={{ width: '100%', marginBottom: '30px' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid #1B2559' }}>
                                    <th style={{ textAlign: 'left', padding: '15px 0', color: '#1B2559', fontSize: '14px' }}>ITEM</th>
                                    <th style={{ textAlign: 'center', padding: '15px 0', color: '#1B2559', fontSize: '14px' }}>QUANTITY</th>
                                    <th style={{ textAlign: 'right', padding: '15px 0', color: '#1B2559', fontSize: '14px' }}>PRICE</th>
                                    <th style={{ textAlign: 'right', padding: '15px 0', color: '#1B2559', fontSize: '14px' }}>TOTAL</th>
                                </tr>
                            </thead>
                            <tbody>
                                {selectedInvoice.items?.map((item, idx) => (
                                    <tr key={idx} style={{ borderBottom: '1px solid #E0E5F2' }}>
                                        <td style={{ padding: '15px 0', color: '#1B2559', fontWeight: '600' }}>{item.product_name || item.name}</td>
                                        <td style={{ padding: '15px 0', textAlign: 'center', color: '#707EAE' }}>{item.quantity}</td>
                                        <td style={{ padding: '15px 0', textAlign: 'right', color: '#707EAE' }}>${parseFloat(item.price).toFixed(2)}</td>
                                        <td style={{ padding: '15px 0', textAlign: 'right', color: '#1B2559', fontWeight: '700' }}>${(item.quantity * item.price).toFixed(2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '20px' }}>
                            <div style={{ width: '250px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '20px', fontWeight: '800', color: '#1B2559' }}>
                                    <span>Total</span>
                                    <span style={{ color: '#4318FF' }}>${parseFloat(selectedInvoice.total_amount).toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="no-print" style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px', marginTop: '40px', paddingTop: '20px', borderTop: '1px solid #E0E5F2' }}>
                        <button className="btn-outline" onClick={handlePrint}>
                            <Printer size={16} /> Print
                        </button>
                        <button className="btn-primary">
                            <Download size={16} /> Download
                        </button>
                    </div>

                    <style>{`
                        @media print {
                            .no-print { display: none !important; }
                            body * { visibility: hidden; }
                            #printable-area, #printable-area * { visibility: visible; }
                            #printable-area { position: absolute; left: 0; top: 0; width: 100%; }
                            .card { box-shadow: none !important; border: none !important; padding: 0 !important; }
                        }
                    `}</style>
                </div>
            )}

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

// ClockIcon helper
const ClockIcon = ({ size, color }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
);

export default Invoices;
