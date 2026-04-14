import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Camera, Edit2, Shield, Bell, Lock } from 'lucide-react';

const Profile = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [isEditing, setIsEditing] = useState(false);
    const [user, setUser] = useState({
        name: 'Aleyne',
        role: 'Senior Admin',
        email: 'aleyne@vegbea.com',
        phone: '+1 (555) 123-4567',
        location: 'New York, USA',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        joined: 'January 2024'
    });

    const handleSave = () => {
        if (!window.confirm('Save changes to your profile?')) {
            return;
        }
        setIsEditing(false);
    };

    return (
        <div className="profile-container">
            <div className="page-header">
                <div>
                    <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>Profile Information</h2>
                    <div className="breadcrumb">
                        <span>Admin</span>
                        <span>/</span>
                        <span className="active">Profile</span>
                    </div>
                </div>
            </div>

            <div className="profile-grid">
                {/* Left Column - User Info Card */}
                <div className="profile-sidebar">
                    <div className="card" style={{ textAlign: 'center' }}>
                        <div style={{ position: 'relative', display: 'inline-block', marginBottom: '20px' }}>
                            <div className="profile-large-avatar-placeholder">
                                <User size={48} color="var(--primary)" />
                            </div>
                            <div className="avatar-edit-btn">
                                <Camera size={16} />
                            </div>
                        </div>
                        {isEditing ? (
                            <div style={{ marginBottom: '20px' }}>
                                <input
                                    type="text"
                                    title="Name"
                                    value={user.name}
                                    onChange={(e) => setUser({ ...user, name: e.target.value })}
                                    className="input"
                                    style={{ textAlign: 'center', fontWeight: '700', fontSize: '18px' }}
                                />
                            </div>
                        ) : (
                            <>
                                <h3 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-main)' }}>{user.name}</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '20px' }}>{user.role}</p>
                            </>
                        )}

                        <div className="profile-stat-grid">
                            <div className="stat-item">
                                <div className="stat-value">124</div>
                                <div className="stat-label">Orders</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-value">4.8</div>
                                <div className="stat-label">Rating</div>
                            </div>
                        </div>

                        <div className="profile-actions">
                            {isEditing ? (
                                <button className="btn-primary" style={{ width: '100%', marginBottom: '10px' }} onClick={handleSave}>
                                    Save Changes
                                </button>
                            ) : (
                                <button className="btn-primary" style={{ width: '100%', marginBottom: '10px' }} onClick={() => setIsEditing(true)}>
                                    <Edit2 size={16} style={{ marginRight: '8px' }} />
                                    Edit Profile
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="card">
                        <h4 className="card-title" style={{ fontSize: '16px', border: 'none', padding: '0', marginBottom: '20px' }}>About Me</h4>
                        <div className="info-list">
                            <div className="info-item">
                                <Mail size={18} color="var(--primary)" />
                                <div>
                                    <div className="info-label">Email</div>
                                    {isEditing ? (
                                        <input
                                            type="email"
                                            title="Email"
                                            value={user.email}
                                            onChange={(e) => setUser({ ...user, email: e.target.value })}
                                            className="input"
                                            style={{ padding: '4px 8px', fontSize: '13px' }}
                                        />
                                    ) : (
                                        <div className="info-value">{user.email}</div>
                                    )}
                                </div>
                            </div>
                            <div className="info-item">
                                <Phone size={18} color="var(--primary)" />
                                <div>
                                    <div className="info-label">Phone</div>
                                    <div className="info-value">{user.phone}</div>
                                </div>
                            </div>
                            <div className="info-item">
                                <MapPin size={18} color="var(--primary)" />
                                <div>
                                    <div className="info-label">Location</div>
                                    <div className="info-value">{user.location}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Tabs and Details */}
                <div className="profile-main">
                    <div className="card" style={{ padding: '0' }}>
                        <div className="profile-tabs">
                            <button
                                className={`profile-tab ${activeTab === 'overview' ? 'active' : ''}`}
                                onClick={() => setActiveTab('overview')}
                            >
                                Overview
                            </button>
                            <button
                                className={`profile-tab ${activeTab === 'security' ? 'active' : ''}`}
                                onClick={() => setActiveTab('security')}
                            >
                                Security
                            </button>
                            <button
                                className={`profile-tab ${activeTab === 'settings' ? 'active' : ''}`}
                                onClick={() => setActiveTab('settings')}
                            >
                                Settings
                            </button>
                        </div>

                        <div style={{ padding: '30px' }}>
                            {activeTab === 'overview' && (
                                <div className="tab-content animate-fade-in">
                                    <h4 style={{ marginBottom: '20px', fontWeight: '700' }}>Recent Activity</h4>
                                    <div className="activity-timeline">
                                        <div className="timeline-item">
                                            <div className="timeline-icon" style={{ backgroundColor: 'var(--primary-light)' }}>
                                                <Shield size={16} color="var(--primary)" />
                                            </div>
                                            <div className="timeline-content">
                                                <div className="timeline-header">
                                                    <span className="timeline-title">Updated security settings</span>
                                                    <span className="timeline-time">2 hours ago</span>
                                                </div>
                                                <p className="timeline-desc">System configurations were modified to enhance backend security.</p>
                                            </div>
                                        </div>
                                        <div className="timeline-item">
                                            <div className="timeline-icon" style={{ backgroundColor: '#E6FAF5' }}>
                                                <Bell size={16} color="#05CD99" />
                                            </div>
                                            <div className="timeline-content">
                                                <div className="timeline-header">
                                                    <span className="timeline-title">Notification settings changed</span>
                                                    <span className="timeline-time">Yesterday</span>
                                                </div>
                                                <p className="timeline-desc">Changed alert preferences for inventory levels.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'security' && (
                                <div className="tab-content animate-fade-in">
                                    <h4 style={{ marginBottom: '20px', fontWeight: '700' }}>Password & Security</h4>
                                    <div className="form-grid">
                                        <div className="form-group-full">
                                            <label className="label">Current Password</label>
                                            <input type="password" title="Current Password" placeholder="••••••••" className="input" />
                                        </div>
                                        <div className="form-group">
                                            <label className="label">New Password</label>
                                            <input type="password" title="New Password" placeholder="••••••••" className="input" />
                                        </div>
                                        <div className="form-group">
                                            <label className="label">Confirm New Password</label>
                                            <input type="password" title="Confirm Password" placeholder="••••••••" className="input" />
                                        </div>
                                    </div>
                                    <button className="btn-primary" style={{ marginTop: '20px' }}>Update Password</button>

                                    <div className="dropdown-divider" style={{ margin: '30px 0' }}></div>

                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <h5 style={{ fontWeight: '700', marginBottom: '4px' }}>Two-Factor Authentication</h5>
                                            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Add an extra layer of security to your account.</p>
                                        </div>
                                        <div className="toggle-switch">
                                            <input type="checkbox" id="2fa-toggle" />
                                            <label htmlFor="2fa-toggle"></label>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'settings' && (
                                <div className="tab-content animate-fade-in">
                                    <h4 style={{ marginBottom: '20px', fontWeight: '700' }}>Account Settings</h4>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                        <div className="setting-row">
                                            <div className="setting-info">
                                                <div className="setting-title">Public Profile</div>
                                                <div className="setting-desc">Making your profile public allows others to see your status.</div>
                                            </div>
                                            <div className="toggle-switch">
                                                <input type="checkbox" id="public-toggle" defaultChecked />
                                                <label htmlFor="public-toggle"></label>
                                            </div>
                                        </div>
                                        <div className="setting-row">
                                            <div className="setting-info">
                                                <div className="setting-title">Email Notifications</div>
                                                <div className="setting-desc">Receive weekly reports and system alerts via email.</div>
                                            </div>
                                            <div className="toggle-switch">
                                                <input type="checkbox" id="email-toggle" defaultChecked />
                                                <label htmlFor="email-toggle"></label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .profile-grid {
                    display: grid;
                    grid-template-columns: 350px 1fr;
                    gap: 30px;
                }
                .profile-large-avatar-placeholder {
                    width: 120px;
                    height: 120px;
                    border-radius: 50%;
                    border: 4px solid white;
                    box-shadow: var(--shadow-card);
                    background: var(--primary-light);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .avatar-edit-btn {
                    position: absolute;
                    bottom: 5px;
                    right: 5px;
                    background: var(--primary);
                    color: white;
                    width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    border: 3px solid white;
                }
                .profile-stat-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    padding: 2px 0 20px;
                    margin-bottom: 20px;
                    border-bottom: 1px solid var(--border);
                }
                .stat-value {
                    font-size: 20px;
                    font-weight: 700;
                    color: var(--text-main);
                }
                .stat-label {
                    font-size: 12px;
                    color: var(--text-secondary);
                }
                .info-list {
                    display: flex;
                    flex-direction: column;
                    gap: 15px;
                }
                .info-item {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                }
                .info-label {
                    font-size: 12px;
                    color: var(--text-secondary);
                }
                .info-value {
                    font-size: 14px;
                    font-weight: 600;
                }
                .profile-tabs {
                    display: flex;
                    padding: 0 20px;
                    border-bottom: 1px solid var(--border);
                }
                .profile-tab {
                    padding: 20px 25px;
                    background: none;
                    border: none;
                    border-bottom: 2px solid transparent;
                    color: var(--text-secondary);
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.2s;
                }
                .profile-tab.active {
                    color: var(--primary);
                    border-bottom-color: var(--primary);
                }
                .timeline-item {
                    display: flex;
                    gap: 20px;
                    margin-bottom: 25px;
                    position: relative;
                }
                .timeline-item:not(:last-child):after {
                    content: '';
                    position: absolute;
                    left: 20px;
                    top: 40px;
                    bottom: -25px;
                    width: 2px;
                    background-color: var(--border);
                }
                .timeline-icon {
                    width: 40px;
                    height: 40px;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }
                .timeline-content {
                    padding-top: 5px;
                }
                .timeline-header {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 5px;
                    gap: 15px;
                }
                .timeline-title {
                    font-weight: 700;
                    font-size: 15px;
                }
                .timeline-time {
                    font-size: 12px;
                    color: var(--text-secondary);
                    white-space: nowrap;
                }
                .timeline-desc {
                    font-size: 14px;
                    color: var(--text-secondary);
                }
                .setting-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding-bottom: 20px;
                    border-bottom: 1px solid var(--border);
                }
                .setting-title {
                    font-weight: 700;
                    margin-bottom: 4px;
                }
                .setting-desc {
                    font-size: 13px;
                    color: var(--text-secondary);
                }
                /* Toggle Switch */
                .toggle-switch {
                    position: relative;
                    width: 50px;
                    height: 24px;
                }
                .toggle-switch input { display: none; }
                .toggle-switch label {
                    position: absolute;
                    top: 0; left: 0; right: 0; bottom: 0;
                    background-color: #E0E5F2;
                    border-radius: 34px;
                    cursor: pointer;
                    transition: .4s;
                }
                .toggle-switch label:before {
                    position: absolute;
                    content: "";
                    height: 18px; width: 18px;
                    left: 3px; bottom: 3px;
                    background-color: white;
                    transition: .4s;
                    border-radius: 50%;
                }
                .toggle-switch input:checked + label { background-color: var(--primary); }
                .toggle-switch input:checked + label:before { transform: translateX(26px); }

                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fadeIn 0.3s ease-out;
                }
            `}</style>
        </div>
    );
};

export default Profile;
