const db = require('../config/db');

exports.getStats = async (req, res) => {
    try {
        const [orders] = await db.query('SELECT COUNT(*) as count, SUM(total_amount) as revenue FROM orders');
        const [users] = await db.query('SELECT COUNT(*) as count FROM users');
        const [products] = await db.query('SELECT COUNT(*) as count FROM products');

        // Detailed charts data could be added here

        res.json({
            totalOrders: orders[0].count,
            totalRevenue: orders[0].revenue || 0,
            totalUsers: users[0].count,
            totalProducts: products[0].count
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
