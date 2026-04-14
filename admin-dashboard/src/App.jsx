import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Categories from './pages/Categories';
import Products from './pages/Products';
import Orders from './pages/Orders';
import Invoices from './pages/Invoices';
import Deliveries from './pages/Deliveries';
import Login from './pages/Login';

import Customers from './pages/Customers';
import Inventory from './pages/Inventory';
import ProductDetails from './pages/ProductDetails';
import OrderDetails from './pages/OrderDetails';

import LogisticsDashboard from './pages/LogisticsDashboard';
import Drivers from './pages/Drivers';
import Vehicles from './pages/Vehicles';
import Tracking from './pages/Tracking';

// New Pages
import Reviews from './pages/Reviews';
import Coupons from './pages/Coupons';
import UsersRoles from './pages/UsersRoles';
import Payments from './pages/Payments';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Profile from './pages/Profile';

const PrivateRoute = ({ children }) => {
  const isAuthenticated = !!localStorage.getItem('adminToken');
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/*"
          element={
            <PrivateRoute>
              <div style={{ display: 'flex' }}>
                <div style={{ display: sidebarOpen ? 'block' : 'none' }}>
                  <Sidebar />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
                  <main className="main-content" style={{ marginLeft: sidebarOpen ? '280px' : '0', transition: 'margin-left 0.3s' }}>
                    <Routes>
                      {/* Dashboard */}
                      <Route path="/" element={<Dashboard />} />

                      {/* E-commerce Routes */}
                      <Route path="/products" element={<Products />} />
                      <Route path="/categories" element={<Categories />} />
                      <Route path="/inventory" element={<Inventory />} />
                      <Route path="/orders" element={<Orders />} />
                      <Route path="/invoices" element={<Invoices />} />
                      <Route path="/customers" element={<Customers />} />
                      <Route path="/reviews" element={<Reviews />} />
                      <Route path="/coupons" element={<Coupons />} />

                      <Route path="/product-details" element={<ProductDetails />} />
                      <Route path="/order-details" element={<OrderDetails />} />

                      {/* New Sections */}
                      <Route path="/users-roles" element={<UsersRoles />} />
                      <Route path="/payments" element={<Payments />} />
                      <Route path="/reports" element={<Reports />} />
                      <Route path="/settings" element={<Settings />} />

                      {/* Logistics Routes */}
                      <Route path="/logistics-dashboard" element={<LogisticsDashboard />} />
                      <Route path="/shipments" element={<Deliveries />} />
                      <Route path="/drivers" element={<Drivers />} />
                      <Route path="/vehicles" element={<Vehicles />} />
                      <Route path="/tracking" element={<Tracking />} />
                      <Route path="/profile" element={<Profile />} />

                      {/* Fallback */}
                      <Route path="*" element={<Dashboard />} />
                    </Routes>
                  </main>
                </div>
              </div>
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
