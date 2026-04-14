import React, { useState } from 'react';
import {
    Save, Globe, CreditCard, Truck, Bell, Shield,
    Mail, DollarSign, MapPin, Smartphone, Image,
    ToggleLeft, ToggleRight, Check, AlertCircle
} from 'lucide-react';
import ConfirmationModal from '../components/ConfirmationModal';

const Settings = () => {
    const [activeTab, setActiveTab] = useState('general');
    const [loading, setLoading] = useState(false);

    const [settings, setSettings] = useState({
        // General
        siteName: 'Vegbea Organic Store',
        siteDescription: 'Premium organic vegetables and fruits online store.',
        supportEmail: 'support@vegbea.com',
        supportPhone: '+1 (555) 123-4567',

        // Store
        currency: 'USD',
        timezone: 'UTC-5 (Eastern Time)',
        address: '123 Organic Lane, Green Valley, CA 90210',
        orderIdPrefix: 'ORD-',

        // Payment
        enableStripe: true,
        stripeKey: 'pk_test_************************',
        enablePayPal: false,
        enableCOD: true,

        // Shipping
        freeShippingThreshold: 50,
        flatRateShipping: 5.99,
        enableLocalPickup: true,

        // Notifications
        emailSenderName: 'Vegbea Team',
        enableOrderEmails: true,
        enableStockAlerts: true,
        stockThreshold: 10
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setSettings(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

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

    const handleSave = () => {
        openModal({
            title: 'Save Settings',
            message: 'Are you sure you want to save these changes? This will update the store configuration.',
            type: 'confirm',
            confirmText: 'Save Changes',
            onConfirm: async () => {
                setLoading(true);
                // Simulate API call
                setTimeout(() => {
                    setLoading(false);
                }, 1000);
            }
        });
    };

    const renderTabContent = () => {
        switch (activeTab) {
            case 'general':
                return (
                    <div className="card animate-fade-in">
                        <h3 className="card-title">General Information</h3>
                        <div className="form-grid">
                            <div className="form-group">
                                <label className="label">Store Name</label>
                                <input className="input" name="siteName" value={settings.siteName} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <label className="label">Support Email</label>
                                <input className="input" type="email" name="supportEmail" value={settings.supportEmail} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <label className="label">Support Phone</label>
                                <input className="input" name="supportPhone" value={settings.supportPhone} onChange={handleChange} />
                            </div>
                            <div className="form-group-full">
                                <label className="label">Store Description (SEO)</label>
                                <textarea className="textarea" rows="3" name="siteDescription" value={settings.siteDescription} onChange={handleChange} />
                            </div>
                        </div>
                    </div>
                );
            case 'store':
                return (
                    <div className="card animate-fade-in">
                        <h3 className="card-title">Store Configuration</h3>
                        <div className="form-grid">
                            <div className="form-group">
                                <label className="label">Currency</label>
                                <select className="select" name="currency" value={settings.currency} onChange={handleChange}>
                                    <option value="USD">USD ($)</option>
                                    <option value="EUR">EUR (€)</option>
                                    <option value="GBP">GBP (£)</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="label">Timezone</label>
                                <select className="select" name="timezone" value={settings.timezone} onChange={handleChange}>
                                    <option value="UTC">UTC</option>
                                    <option value="UTC-5 (Eastern Time)">UTC-5 (Eastern Time)</option>
                                    <option value="UTC-8 (Pacific Time)">UTC-8 (Pacific Time)</option>
                                    <option value="GMT+1 (London)">GMT+1 (London)</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="label">Order ID Prefix</label>
                                <input className="input" name="orderIdPrefix" value={settings.orderIdPrefix} onChange={handleChange} />
                            </div>
                            <div className="form-group-full">
                                <label className="label">Store Physical Address</label>
                                <textarea className="textarea" rows="2" name="address" value={settings.address} onChange={handleChange} />
                            </div>
                        </div>
                    </div>
                );
            case 'payment':
                return (
                    <div className="card animate-fade-in">
                        <h3 className="card-title">Payment Gateways</h3>
                        <div className="space-y-6">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', background: '#F4F7FE', borderRadius: '15px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <div style={{ background: '#635BFF', padding: '10px', borderRadius: '10px', color: 'white' }}>
                                        <CreditCard size={24} />
                                    </div>
                                    <div>
                                        <h4 style={{ margin: 0, fontWeight: '700', color: '#1B2559' }}>Stripe</h4>
                                        <p style={{ margin: 0, fontSize: '13px', color: '#A3AED0' }}>Credit Card Payments</p>
                                    </div>
                                </div>
                                <ToggleSwitch checked={settings.enableStripe} onChange={() => setSettings({ ...settings, enableStripe: !settings.enableStripe })} />
                            </div>

                            {settings.enableStripe && (
                                <div className="form-group" style={{ marginLeft: '20px', borderLeft: '3px solid #E0E5F2', paddingLeft: '20px' }}>
                                    <label className="label">Publishable Key</label>
                                    <input className="input" type="password" name="stripeKey" value={settings.stripeKey} onChange={handleChange} />
                                </div>
                            )}

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', background: '#F4F7FE', borderRadius: '15px', marginTop: '15px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <div style={{ background: '#0070BA', padding: '10px', borderRadius: '10px', color: 'white' }}>
                                        <DollarSign size={24} />
                                    </div>
                                    <div>
                                        <h4 style={{ margin: 0, fontWeight: '700', color: '#1B2559' }}>PayPal</h4>
                                        <p style={{ margin: 0, fontSize: '13px', color: '#A3AED0' }}>PayPal Express Checkout</p>
                                    </div>
                                </div>
                                <ToggleSwitch checked={settings.enablePayPal} onChange={() => setSettings({ ...settings, enablePayPal: !settings.enablePayPal })} />
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', background: '#F4F7FE', borderRadius: '15px', marginTop: '15px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <div style={{ background: '#05CD99', padding: '10px', borderRadius: '10px', color: 'white' }}>
                                        <Smartphone size={24} />
                                    </div>
                                    <div>
                                        <h4 style={{ margin: 0, fontWeight: '700', color: '#1B2559' }}>Cash on Delivery</h4>
                                        <p style={{ margin: 0, fontSize: '13px', color: '#A3AED0' }}>Pay upon receipt</p>
                                    </div>
                                </div>
                                <ToggleSwitch checked={settings.enableCOD} onChange={() => setSettings({ ...settings, enableCOD: !settings.enableCOD })} />
                            </div>
                        </div>
                    </div>
                );
            case 'shipping':
                return (
                    <div className="card animate-fade-in">
                        <h3 className="card-title">Shipping & Delivery</h3>
                        <div className="form-grid">
                            <div className="form-group">
                                <label className="label">Flat Rate Shipping Cost ($)</label>
                                <input className="input" type="number" name="flatRateShipping" value={settings.flatRateShipping} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <label className="label">Free Shipping Threshold ($)</label>
                                <input className="input" type="number" name="freeShippingThreshold" value={settings.freeShippingThreshold} onChange={handleChange} />
                            </div>
                            <div className="form-group-full">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
                                    <input type="checkbox" id="localPickup" checked={settings.enableLocalPickup} onChange={(e) => setSettings({ ...settings, enableLocalPickup: e.target.checked })} style={{ width: '18px', height: '18px' }} />
                                    <label htmlFor="localPickup" style={{ fontSize: '14px', marginBottom: 0, cursor: 'pointer' }}>Enable Local Pickup Option</label>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="settings-page">
            <div className="page-header">
                <div>
                    <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#1B2559' }}>Settings</h2>
                    <div className="breadcrumb">
                        <span>Home</span>
                        <span style={{ margin: '0 5px' }}>/</span>
                        <span className="active">Settings</span>
                    </div>
                </div>
                <button
                    className="btn-primary"
                    onClick={handleSave}
                    disabled={loading}
                    style={{ opacity: loading ? 0.7 : 1, display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                    {loading ? 'Saving...' : <><Save size={18} /> Save Changes</>}
                </button>
            </div>

            <div className="settings-container">
                {/* Sidebar Navigation for Settings */}
                <div className="card settings-sidebar" style={{ padding: '20px', width: '280px', height: 'fit-content' }}>
                    <TabButton active={activeTab === 'general'} onClick={() => setActiveTab('general')} icon={<Globe size={18} />} label="General" />
                    <TabButton active={activeTab === 'store'} onClick={() => setActiveTab('store')} icon={<MapPin size={18} />} label="Store Info" />
                    <TabButton active={activeTab === 'payment'} onClick={() => setActiveTab('payment')} icon={<CreditCard size={18} />} label="Payments" />
                    <TabButton active={activeTab === 'shipping'} onClick={() => setActiveTab('shipping')} icon={<Truck size={18} />} label="Shipping" />
                    <TabButton active={activeTab === 'notifications'} onClick={() => setActiveTab('notifications')} icon={<Bell size={18} />} label="Notifications" />
                    <TabButton active={activeTab === 'security'} onClick={() => setActiveTab('security')} icon={<Shield size={18} />} label="Security" />
                </div>

                {/* Main Content Area */}
                <div style={{ flex: 1 }}>
                    {renderTabContent()}

                    {/* Fallback for mocked tabs */}
                    {['notifications', 'security'].includes(activeTab) && (
                        <div className="card" style={{ textAlign: 'center', padding: '50px' }}>
                            <div style={{ background: '#F4F7FE', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                                <AlertCircle size={30} color="#4318FF" />
                            </div>
                            <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#1B2559' }}>Coming Soon</h3>
                            <p style={{ color: '#A3AED0' }}>This settings module is currently under development.</p>
                        </div>
                    )}
                </div>
            </div>
            <ConfirmationModal
                isOpen={modalConfig.isOpen}
                onClose={closeModal}
                onConfirm={modalConfig.onConfirm}
                title={modalConfig.title}
                message={modalConfig.message}
                type={modalConfig.type}
                confirmText={modalConfig.confirmText}
                isLoading={loading}
            />
        </div>
    );
};

// Helper Components
const TabButton = ({ active, onClick, icon, label }) => (
    <button
        onClick={onClick}
        style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 15px',
            background: active ? '#F4F7FE' : 'transparent',
            border: 'none',
            borderRadius: '12px',
            color: active ? '#4318FF' : '#A3AED0',
            fontWeight: active ? '700' : '500',
            cursor: 'pointer',
            textAlign: 'left',
            marginBottom: '5px',
            transition: 'all 0.2s'
        }}
    >
        {icon}
        {label}
    </button>
);

const ToggleSwitch = ({ checked, onChange }) => (
    <div
        onClick={onChange}
        style={{
            width: '50px',
            height: '26px',
            background: checked ? '#4318FF' : '#E0E5F2',
            borderRadius: '13px',
            position: 'relative',
            cursor: 'pointer',
            transition: 'background 0.3s'
        }}
    >
        <div style={{
            width: '20px',
            height: '20px',
            background: 'white',
            borderRadius: '50%',
            position: 'absolute',
            top: '3px',
            left: checked ? '27px' : '3px',
            transition: 'left 0.3s',
            boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
        }} />
    </div>
);

export default Settings;
