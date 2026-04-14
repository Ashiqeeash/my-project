import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { Lock, Mail, AlertCircle, ArrowRight, LayoutDashboard } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            const res = await api.post('/auth/admin/login', { email, password });
            localStorage.setItem('adminToken', res.data.token);
            navigate('/');
        } catch (err) {
            const msg = err.response?.data?.message || err.response?.data?.error || 'Connection error. Is the backend running?';
            setError(msg);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={{ display: 'flex', height: '100vh', width: '100vw', fontFamily: "'Inter', sans-serif" }}>
            {/* Left Brand Panel */}
            <div style={{
                flex: '1',
                background: 'linear-gradient(135deg, #4318FF 0%, #3057E1 100%)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '80px',
                color: 'white',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{ position: 'relative', zIndex: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '40px' }}>
                        <img src="/logo-white.png" alt="Vegbea" style={{ height: '140px', width: 'auto' }} />
                    </div>
                    <h2 style={{ fontSize: '48px', fontWeight: '700', lineHeight: '1.2', marginBottom: '20px' }}>
                        Manage your <br />store efficiently.
                    </h2>
                    <p style={{ fontSize: '18px', opacity: '0.8', lineHeight: '1.6', maxWidth: '450px' }}>
                        Access your dashboard, track orders, manage products, and analyze performance in one place.
                    </p>
                </div>

                {/* Decorative Circles */}
                <div style={{
                    position: 'absolute', width: '400px', height: '400px', background: 'rgba(255,255,255,0.1)',
                    borderRadius: '50%', top: '-100px', right: '-100px', zIndex: 1
                }}></div>
                <div style={{
                    position: 'absolute', width: '300px', height: '300px', background: 'rgba(255,255,255,0.05)',
                    borderRadius: '50%', bottom: '50px', left: '-50px', zIndex: 1
                }}></div>
            </div>

            {/* Right Form Panel */}
            <div style={{
                flex: '0 0 500px',
                background: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '40px'
            }}>
                <div style={{ width: '100%', maxWidth: '380px' }}>
                    <div style={{ marginBottom: '40px' }}>
                        <h3 style={{ fontSize: '32px', fontWeight: '800', color: '#1b2559', marginBottom: '10px' }}>Sign In</h3>
                        <p style={{ color: '#a3aed0', fontSize: '16px' }}>Enter your email and password to sign in!</p>
                    </div>

                    {error && (
                        <div style={{
                            background: '#fee2e2', color: '#ef4444', padding: '15px', borderRadius: '10px',
                            marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14px'
                        }}>
                            <AlertCircle size={18} /> {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin}>
                        <div style={{ marginBottom: '25px' }}>
                            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#1b2559', marginBottom: '10px' }}>
                                Email
                            </label>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type="email"
                                    placeholder="mail@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    style={{
                                        width: '100%', padding: '15px 15px 15px 45px', borderRadius: '16px',
                                        border: '1px solid #e0e5f2', fontSize: '14px', outline: 'none', transition: 'all 0.2s',
                                        color: '#1b2559'
                                    }}
                                />
                                <Mail size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#a3aed0' }} />
                            </div>
                        </div>

                        <div style={{ marginBottom: '30px' }}>
                            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#1b2559', marginBottom: '10px' }}>
                                Password
                            </label>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type="password"
                                    placeholder="Min. 8 characters"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    style={{
                                        width: '100%', padding: '15px 15px 15px 45px', borderRadius: '16px',
                                        border: '1px solid #e0e5f2', fontSize: '14px', outline: 'none', transition: 'all 0.2s',
                                        color: '#1b2559'
                                    }}
                                />
                                <Lock size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#a3aed0' }} />
                            </div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', fontSize: '14px' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: '#1b2559' }}>
                                <input type="checkbox" style={{ accentColor: '#4318FF' }} /> Keep me logged in
                            </label>
                            <a href="#" style={{ color: '#4318FF', fontWeight: '600', textDecoration: 'none' }}>Forgot Password?</a>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            style={{
                                width: '100%', padding: '15px', background: '#4318FF', color: 'white', border: 'none',
                                borderRadius: '16px', fontSize: '16px', fontWeight: '600', cursor: 'pointer',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                                transition: '0.3s', opacity: isLoading ? 0.7 : 1
                            }}
                        >
                            {isLoading ? 'Signing In...' : 'Sign In'} <ArrowRight size={18} />
                        </button>
                    </form>

                    <div style={{ marginTop: '40px', textAlign: 'center', fontSize: '14px', color: '#a3aed0' }}>
                        <p>&copy; {new Date().getFullYear()} Vegbea Admin Dashboard. All rights reserved.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
