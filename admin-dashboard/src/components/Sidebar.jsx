import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    ShoppingCart,
    ChevronDown,
    Package,
    Layers,
    Truck,
    Users,
    ClipboardList,
    Map,
    Star,
    Ticket,
    Shield,
    CreditCard,
    FileBarChart,
    Settings,
    LogOut,
    Box,
    User,
    FileText
} from 'lucide-react';

const Sidebar = () => {
    // Keep expanded states for potential submenus
    const [ecommerceOpen, setEcommerceOpen] = useState(true);
    const [logisticsOpen, setLogisticsOpen] = useState(false);

    return (
        <div className="sidebar">
            <div className="sidebar-logo">
                <div style={{ padding: '8px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img src="/logo.png" alt="Vegbea" style={{ height: '90px', width: 'auto' }} />
                </div>
            </div>

            <nav className="sidebar-nav">

                {/* --- MAIN --- */}
                <div className="sidebar-menu-header">Main Dashboard</div>
                <NavItem to="/" icon={<LayoutDashboard size={20} />} label="Dashboard" />


                {/* --- E-COMMERCE --- */}
                <div className="sidebar-menu-header">E-Commerce</div>
                <NavItem to="/products" icon={<Package size={20} />} label="Products" />
                <NavItem to="/orders" icon={<ClipboardList size={20} />} label="Orders" />
                <NavItem to="/invoices" icon={<FileText size={20} />} label="Invoices" />
                <NavItem to="/categories" icon={<Layers size={20} />} label="Categories" />
                <NavItem to="/customers" icon={<User size={20} />} label="Customers" />
                <NavItem to="/reviews" icon={<Star size={20} />} label="Reviews" />
                <NavItem to="/coupons" icon={<Ticket size={20} />} label="Coupons" />

                {/* --- LOGISTICS --- */}
                <div className="sidebar-menu-header">Logistics</div>
                <NavItem to="/logistics-dashboard" icon={<Truck size={20} />} label="Fleet Status" />
                <NavItem to="/shipments" icon={<Box size={20} />} label="Shipments" />
                <NavItem to="/drivers" icon={<Users size={20} />} label="Drivers" />
                <NavItem to="/vehicles" icon={<Truck size={20} />} label="Vehicles" />
                <NavItem to="/tracking" icon={<Map size={20} />} label="Live Tracking" />

                {/* --- FINANCE & ADMIN --- */}
                <div className="sidebar-menu-header">Finance & Settings</div>
                <NavItem to="/users-roles" icon={<Users size={20} />} label="Users & Roles" />
                <NavItem to="/payments" icon={<CreditCard size={20} />} label="Payments" />
                <NavItem to="/reports" icon={<FileBarChart size={20} />} label="Reports" />
                <NavItem to="/settings" icon={<Settings size={20} />} label="Settings" />

                {/* --- LOGOUT --- */}
                <div style={{ marginTop: '40px', padding: '0 20px' }}>
                    <div
                        className="nav-item"
                        style={{ color: '#EE5D50', cursor: 'pointer' }}
                        onClick={() => {
                            if (window.confirm('Are you sure you want to logout?')) {
                                localStorage.removeItem('adminToken');
                                window.location.href = '/login';
                            }
                        }}
                    >
                        <LogOut size={20} />
                        <span style={{ fontWeight: '500' }}>Sign Out</span>
                    </div>
                </div>

            </nav>
        </div>
    );
};

const NavItem = ({ to, icon, label }) => (
    <NavLink
        to={to}
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
    >
        {icon}
        <span>{label}</span>
    </NavLink>
);

export default Sidebar;
