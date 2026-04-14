const db = require('../config/db');

exports.placeOrder = async (req, res) => {
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();
        const { user_id, items, total_amount, payment_method, customer_name, customer_email, customer_phone, shipping_address } = req.body;

        const [orderResult] = await connection.execute(
            'INSERT INTO orders (user_id, total_amount, customer_name, customer_email, customer_phone, shipping_address) VALUES (?, ?, ?, ?, ?, ?)',
            [user_id || null, total_amount, customer_name || 'Guest', customer_email || '', customer_phone || '', shipping_address || '']
        );
        const orderId = orderResult.insertId;

        for (const item of items) {
            await connection.execute(
                'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
                [orderId, item.product_id, item.quantity, item.price]
            );
        }

        await connection.execute(
            'INSERT INTO payments (order_id, payment_method) VALUES (?, ?)',
            [orderId, payment_method]
        );

        await connection.execute(
            'INSERT INTO deliveries (order_id) VALUES (?)',
            [orderId]
        );

        await connection.commit();
        res.status(201).json({ message: 'Order placed successfully', orderId });
    } catch (err) {
        await connection.rollback();
        res.status(500).json({ error: err.message });
    } finally {
        connection.release();
    }
};

exports.getAllOrders = async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT o.*, u.name as user_name 
            FROM orders o 
            JOIN users u ON o.user_id = u.id
            ORDER BY o.created_at DESC
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getUserOrders = async (req, res) => {
    try {
        const { userId } = req.params;
        const [rows] = await db.execute('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC', [userId]);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { order_status } = req.body;
        await db.execute('UPDATE orders SET order_status = ? WHERE id = ?', [order_status, id]);
        res.json({ message: 'Order status updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getStats = async (req, res) => {
    try {
        const [products] = await db.execute('SELECT COUNT(*) as total FROM products');
        const [orders] = await db.execute('SELECT COUNT(*) as total FROM orders');
        const [revenue] = await db.execute('SELECT SUM(total_amount) as total FROM orders WHERE payment_status = "Paid"');
        res.json({
            totalProducts: products[0].total,
            totalOrders: orders[0].total,
            totalRevenue: revenue[0].total || 0
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteOrder = async (req, res) => {
    try {
        const { id } = req.params;
        await db.execute('DELETE FROM orders WHERE id = ?', [id]);
        res.json({ message: 'Order deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
