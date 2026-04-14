const db = require('../config/db');

exports.getDeliveries = async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT d.*, o.user_id, o.order_status 
            FROM deliveries d
            JOIN orders o ON d.order_id = o.id
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateDelivery = async (req, res) => {
    try {
        const { id } = req.params;
        const { delivery_status, tracking_number } = req.body;
        await db.execute(
            'UPDATE deliveries SET delivery_status = ?, tracking_number = ? WHERE id = ?',
            [delivery_status, tracking_number, id]
        );
        res.json({ message: 'Delivery updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteDelivery = async (req, res) => {
    try {
        const { id } = req.params;
        await db.execute('DELETE FROM deliveries WHERE id = ?', [id]);
        res.json({ message: 'Delivery deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
