CREATE DATABASE IF NOT EXISTS ecommerce_db;
USE ecommerce_db;

-- Admins Table (Enhanced for Roles)
CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'Admin',
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Users Table (Customers)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Categories Table
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    status ENUM('active', 'inactive') DEFAULT 'active'
);

-- Products Table
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category_id INT,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    image VARCHAR(255),
    badge VARCHAR(50) DEFAULT 'none',
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- Orders Table
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    customer_name VARCHAR(255),
    customer_email VARCHAR(255),
    customer_phone VARCHAR(20),
    shipping_address TEXT,
    total_amount DECIMAL(10, 2) NOT NULL,
    order_status ENUM('Pending', 'Packed', 'Shipped', 'Delivered', 'Cancelled') DEFAULT 'Pending',
    payment_status ENUM('Pending', 'Paid', 'Failed') DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Order Items Table
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT,
    product_id INT,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
);

-- Payments Table
CREATE TABLE IF NOT EXISTS payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT,
    transaction_id VARCHAR(100),
    amount DECIMAL(10, 2) NOT NULL,
    payment_method ENUM('COD', 'UPI', 'Card', 'PayPal') NOT NULL,
    payment_status VARCHAR(50) DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- Reviews Table
CREATE TABLE IF NOT EXISTS reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT,
    user_id INT,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    status ENUM('Pending', 'Published', 'Rejected') DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Coupons Table
CREATE TABLE IF NOT EXISTS coupons (
    id INT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(50) UNIQUE NOT NULL,
    discount_type ENUM('percentage', 'fixed') NOT NULL,
    discount_value DECIMAL(10, 2) NOT NULL,
    expiry_date DATE,
    status ENUM('Active', 'Expired', 'Inactive') DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Settings Table
CREATE TABLE IF NOT EXISTS settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Logistics: Drivers Table
CREATE TABLE IF NOT EXISTS drivers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    status ENUM('Available', 'On Trip', 'Inactive') DEFAULT 'Available',
    vehicle_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Logistics: Vehicles Table
CREATE TABLE IF NOT EXISTS vehicles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    plate_number VARCHAR(50) UNIQUE NOT NULL,
    type VARCHAR(50), 
    capacity VARCHAR(50),
    status ENUM('Active', 'Maintenance', 'Inactive') DEFAULT 'Active',
    driver_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Deliveries Table (Created after drivers/vehicles)
CREATE TABLE IF NOT EXISTS deliveries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT,
    delivery_status ENUM('Assigned', 'In Transit', 'Delivered') DEFAULT 'Assigned',
    tracking_number VARCHAR(100),
    driver_id INT,
    vehicle_id INT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (driver_id) REFERENCES drivers(id) ON DELETE SET NULL,
    FOREIGN KEY (vehicle_id) REFERENCES vehicles(id) ON DELETE SET NULL
);


-- Initial Categories for Fruit & Veg Store
INSERT IGNORE INTO categories (name, status) VALUES 
('Fresh Vegetables', 'active'),
('Organic Fruits', 'active'),
('Seasonal Picks', 'active'),
('Berries & Melons', 'active'),
('Exotic Fruits', 'active'),
('Leafy Greens', 'active');

-- Initial Products for Fruit & Veg Store
INSERT IGNORE INTO products (category_id, name, description, price, stock, badge) VALUES 
((SELECT id FROM categories WHERE name = 'Fresh Vegetables'), 'Fresh Organic Carrots', 'Sweet and crunchy organic carrots.', 2.99, 100, 'Organic'),
((SELECT id FROM categories WHERE name = 'Organic Fruits'), 'Red Gala Apples', 'Crisp and sweet red gala apples.', 1.49, 150, 'Hot'),
((SELECT id FROM categories WHERE name = 'Leafy Greens'), 'Baby Spinach Pack', 'Pre-washed tender baby spinach leaves.', 3.50, 80, 'Fresh'),
((SELECT id FROM categories WHERE name = 'Organic Fruits'), 'Ripe Cavendish Bananas', 'A bunch of perfectly ripe bananas.', 0.99, 200, 'Sale'),
((SELECT id FROM categories WHERE name = 'Berries & Melons'), 'Seedless Red Grapes', 'Sweet and juicy seedless grapes.', 4.99, 60, 'Hot'),
((SELECT id FROM categories WHERE name = 'Fresh Vegetables'), 'Organic Broccoli Florets', 'High-quality organic broccoli.', 3.25, 90, 'Organic'),
((SELECT id FROM categories WHERE name = 'Fresh Vegetables'), 'Vine-Ripened Tomatoes', 'Fresh and juicy tomatoes.', 2.50, 120, 'New'),
((SELECT id FROM categories WHERE name = 'Berries & Melons'), 'Fresh Strawberries', 'Sweet and aromatic fresh strawberries.', 5.99, 40, 'Limited'),
((SELECT id FROM categories WHERE name = 'Exotic Fruits'), 'Dragon Fruit (Pitaya)', 'Vibrant and exotic dragon fruit.', 6.50, 30, 'Exotic'),
((SELECT id FROM categories WHERE name = 'Seasonal Picks'), 'Sweet Corn Cobs', 'Freshly harvested sweet corn.', 1.20, 100, 'Seasonal');
