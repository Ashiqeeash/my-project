import React, { useEffect, useState } from 'react';
import api from '../api';
import { Package, ShoppingCart, DollarSign, TrendingUp, Users, Calendar, ArrowUpRight } from 'lucide-react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, ArcElement);

const Dashboard = () => {
    const [stats, setStats] = useState({ totalProducts: 0, totalOrders: 0, totalRevenue: 0 });
    const [recentOrders, setRecentOrders] = useState([]);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await api.get('/orders/stats');
                setStats(res.data);
                // Mock recent orders if API doesn't provide them yet, or add endpoint later
                setRecentOrders([
                    { id: '#ORD-001', product: 'Organic Bananas (1kg)', customer: 'John Doe', price: '$4.50', status: 'Completed' },
                    { id: '#ORD-002', product: 'Fresh Avocados (Pack of 4)', customer: 'Sarah Smith', price: '$12.00', status: 'Pending' },
                    { id: '#ORD-003', product: 'Red Gala Apples (2kg)', customer: 'Mike Johnson', price: '$8.20', status: 'Completed' },
                    { id: '#ORD-004', product: 'Carrot Bag (5kg)', customer: 'Anna Davis', price: '$6.50', status: 'Of Delivery' },
                ]);
            } catch (err) {
                console.error("Error fetching stats:", err);
            }
        };
        fetchStats();
    }, []);

    // Chart Data (Mock data for visual purposes, can be connected to real API later)
    const lineChartData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [
            {
                label: 'Revenue ($)',
                data: [5000, 7000, 8000, 6000, 9000, 11000, 13000, 12000, 15000, 17000, 16000, 19000],
                borderColor: '#4318FF',
                backgroundColor: 'rgba(67, 24, 255, 0.1)',
                tension: 0.4,
                fill: true,
                pointRadius: 0,
                pointHoverRadius: 6,
            },
            {
                label: 'Profit ($)',
                data: [2000, 3000, 3500, 2500, 4000, 5000, 6000, 5500, 7000, 8000, 7500, 9000],
                borderColor: '#6AD2FF',
                backgroundColor: 'rgba(106, 210, 255, 0.1)',
                tension: 0.4,
                fill: true,
                pointRadius: 0,
                pointHoverRadius: 6,
            }
        ]
    };

    const lineChartOptions = {
        responsive: true,
        plugins: {
            legend: { display: false },
            tooltip: { mode: 'index', intersect: false },
        },
        scales: {
            x: { grid: { display: false }, ticks: { color: '#A3AED0' } },
            y: { grid: { borderDash: [5, 5], color: '#E0E5F2' }, ticks: { color: '#A3AED0' } }
        },
        interaction: {
            intersect: false,
            mode: 'nearest',
        },
    };

    const barChartData = {
        labels: ['Vegetables', 'Fruits', 'Leafy Greens', 'Root Veg', 'Berries'],
        datasets: [
            {
                label: 'Sales',
                data: [120, 150, 80, 70, 40],
                backgroundColor: '#4318FF',
                borderRadius: 20,
                barThickness: 20,
            }
        ]
    };

    const barChartOptions = {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
            x: { grid: { display: false }, ticks: { color: '#A3AED0' } },
            y: { display: false }
        }
    };

    return (
        <div className="dashboard-page">
            <div className="page-header">
                <div>
                    <div style={{ fontSize: '14px', color: '#A3AED0', marginBottom: '5px' }}>Hi Administrator,</div>
                    <h1 style={{ fontSize: '30px', fontWeight: '700', color: '#1B2559' }}>Welcome Back!</h1>
                </div>
                <div className="glass" style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Calendar size={18} color="#A3AED0" />
                    <span style={{ fontSize: '14px', fontWeight: '500', color: '#A3AED0' }}>{new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                </div>
            </div>

            {/* Stats Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '30px' }}>
                <StatCard
                    icon={<DollarSign size={24} color="#4318FF" />}
                    label="Total Revenue"
                    value={`$${stats.totalRevenue.toFixed(2)}`}
                    trend="+12.5%"
                    trendUp={true}
                    bg="#F4F7FE"
                />
                <StatCard
                    icon={<ShoppingCart size={24} color="#4318FF" />}
                    label="Total Orders"
                    value={stats.totalOrders}
                    trend="+8.2%"
                    trendUp={true}
                    bg="#F4F7FE"
                />
                <StatCard
                    icon={<Package size={24} color="#4318FF" />}
                    label="Total Products"
                    value={stats.totalProducts}
                    trend="+2.4%"
                    trendUp={true}
                    bg="#F4F7FE"
                />
                <StatCard
                    icon={<Users size={24} color="#4318FF" />}
                    label="Active Users"
                    value="1,240"
                    trend="-1.1%"
                    trendUp={false}
                    bg="#F4F7FE"
                />
            </div>

            {/* Charts Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px', marginBottom: '30px' }}>
                {/* Line Chart */}
                <div className="card" style={{ height: '400px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <div>
                            <h3 className="card-title" style={{ border: 'none', marginBottom: '5px', padding: 0 }}>Revenue Report</h3>
                            <p style={{ fontSize: '12px', color: '#05CD99', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: '700' }}>
                                <ArrowUpRight size={14} /> +24.5% <span style={{ color: '#A3AED0', fontWeight: '500' }}>vs last month</span>
                            </p>
                        </div>
                        <div style={{ background: '#F4F7FE', padding: '5px', borderRadius: '10px' }}>
                            <TrendingUp size={20} color="#4318FF" />
                        </div>
                    </div>
                    <div style={{ height: '300px' }}>
                        <Line data={lineChartData} options={lineChartOptions} />
                    </div>
                </div>

                {/* Bar Chart */}
                <div className="card" style={{ height: '400px' }}>
                    <h3 className="card-title" style={{ border: 'none', marginBottom: '20px', padding: 0 }}>Sales by Category</h3>
                    <div style={{ height: '300px' }}>
                        <Bar data={barChartData} options={barChartOptions} />
                    </div>
                </div>
            </div>

            {/* Recent Orders & Traffic */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h3 className="card-title" style={{ border: 'none', margin: 0, padding: 0 }}>Recent Orders</h3>
                        <button style={{ background: '#F4F7FE', color: '#4318FF', border: 'none', padding: '8px 16px', borderRadius: '10px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>See all</button>
                    </div>

                    <table style={{ width: '100%' }}>
                        <thead>
                            <tr style={{ textAlign: 'left', color: '#A3AED0', fontSize: '12px' }}>
                                <th style={{ paddingBottom: '15px' }}>ORDER ID</th>
                                <th style={{ paddingBottom: '15px' }}>PRODUCT</th>
                                <th style={{ paddingBottom: '15px' }}>CUSTOMER</th>
                                <th style={{ paddingBottom: '15px' }}>PRICE</th>
                                <th style={{ paddingBottom: '15px' }}>STATUS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentOrders.map((order, index) => (
                                <tr key={index} style={{ borderBottom: '1px solid #F4F7FE' }}>
                                    <td style={{ padding: '15px 0', fontSize: '14px', fontWeight: '700', color: '#1B2559' }}>{order.id}</td>
                                    <td style={{ padding: '15px 0', fontSize: '14px', fontWeight: '700', color: '#1B2559' }}>{order.product}</td>
                                    <td style={{ padding: '15px 0', fontSize: '14px', color: '#A3AED0' }}>{order.customer}</td>
                                    <td style={{ padding: '15px 0', fontSize: '14px', fontWeight: '700', color: '#1B2559' }}>{order.price}</td>
                                    <td style={{ padding: '15px 0' }}>
                                        <span style={{
                                            display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', fontWeight: '700',
                                            color: order.status === 'Completed' ? '#05CD99' : '#FFB547'
                                        }}>
                                            {order.status === 'Completed' ? <Users size={14} /> : <Calendar size={14} />}
                                            {order.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="card" style={{ background: 'linear-gradient(135deg, #868CFF 0%, #4318FF 100%)', color: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
                    <div style={{ background: 'rgba(255,255,255,0.2)', padding: '15px', borderRadius: '50%', marginBottom: '20px' }}>
                        <Star size={30} color="white" fill="white" />
                    </div>
                    <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '10px' }}>Go Premium!</h3>
                    <p style={{ fontSize: '14px', opacity: '0.8', marginBottom: '20px', maxWidth: '200px' }}>Unlock all features and get unlimited access to our support team.</p>
                    <button style={{ background: 'white', color: '#4318FF', border: 'none', padding: '12px 30px', borderRadius: '15px', fontWeight: '700', cursor: 'pointer' }}>Get Pro Now</button>
                </div>
            </div>
        </div>
    );
};

// Helper for Star icon since we missed importing it
const Star = ({ size, color, fill }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill || "none"} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
);


const StatCard = ({ icon, label, value, trend, trendUp, bg }) => (
    <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '20px', marginBottom: '0' }}>
        <div style={{ background: bg, padding: '15px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {icon}
        </div>
        <div>
            <p style={{ color: '#A3AED0', fontSize: '14px', marginBottom: '2px', fontWeight: '500' }}>{label}</p>
            <h2 style={{ fontSize: '24px', margin: 0, color: '#1B2559', fontWeight: '700' }}>{value}</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', marginTop: '5px' }}>
                <span style={{ color: trendUp ? '#05CD99' : '#EE5D50', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '2px' }}>
                    {trendUp ? '↑' : '↓'} {trend}
                </span>
                <span style={{ color: '#A3AED0' }}>since last month</span>
            </div>
        </div>
    </div>
);

export default Dashboard;
