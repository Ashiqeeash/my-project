const db = require('../config/db');

exports.getAllCustomers = async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT id, name, email, phone, created_at FROM users ORDER BY created_at DESC');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getCustomerStats = async (req, res) => {
    try {
        const [total] = await db.execute('SELECT COUNT(*) as total FROM users');
        const [recent] = await db.execute('SELECT COUNT(*) as recent FROM users WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)');
        res.json({
            totalCustomers: total[0].total,
            recentCustomers: recent[0].recent
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteCustomer = async (req, res) => {
    try {
        const { id } = req.params;
        await db.execute('DELETE FROM users WHERE id = ?', [id]);
        res.json({ message: 'Customer deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
