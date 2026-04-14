import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, Moon, ChevronDown, User, Settings, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header = ({ sidebarOpen, setSidebarOpen }) => {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <header className="header" style={{ left: sidebarOpen ? '280px' : '0', transition: 'left 0.3s' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div
                    style={{ cursor: 'pointer', color: 'var(--text-body)' }}
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4 6H20M4 12H20M4 18H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
                <div className="header-search">
                    <Search size={18} color="#64748b" />
                    <input type="text" placeholder="Type to search..." />
                    <span style={{ fontSize: '12px', color: '#94a3b8', background: '#fff', border: '1px solid #e2e8f0', padding: '2px 6px', borderRadius: '4px' }}>⌘K</span>
                </div>
            </div>

            <div className="header-actions">
                <button className="header-icon-btn">
                    <Moon size={22} />
                </button>
                <button className="header-icon-btn">
                    <Bell size={22} />
                </button>

                <div
                    className="header-user"
                    ref={dropdownRef}
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    style={{ cursor: 'pointer', position: 'relative' }}
                >
                    <div className="user-avatar-placeholder">
                        <User size={20} color="var(--primary)" />
                    </div>
                    <ChevronDown
                        size={16}
                        color="#64748b"
                        style={{
                            transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.2s ease'
                        }}
                    />

                    {dropdownOpen && (
                        <div className="profile-dropdown">
                            <div className="dropdown-header">
                                <div style={{ fontWeight: '700', color: 'var(--text-main)' }}>Aleyne</div>
                                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Admin Status</div>
                            </div>
                            <div className="dropdown-divider"></div>
                            <Link to="/profile" className="dropdown-item">
                                <User size={18} />
                                <span>My Profile</span>
                            </Link>
                            <Link to="/settings" className="dropdown-item">
                                <Settings size={18} />
                                <span>Settings</span>
                            </Link>
                            <div className="dropdown-divider"></div>
                            <button className="dropdown-item logout" onClick={() => {
                                localStorage.removeItem('adminToken');
                                window.location.href = '/login';
                            }}>
                                <LogOut size={18} />
                                <span>Logout</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
