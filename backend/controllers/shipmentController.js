const db = require('../config/db');

exports.getAllShipments = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM deliveries WHERE delivery_status IN ("Assigned", "In Transit", "Delivered")');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getShipmentById = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM deliveries WHERE id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ message: 'Shipment not found' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateShipmentStatus = async (req, res) => {
    try {
        const { delivery_status, tracking_number } = req.body;
        await db.query(
            'UPDATE deliveries SET delivery_status = ?, tracking_number = ? WHERE id = ?',
            [delivery_status, tracking_number, req.params.id]
        );
        res.json({ message: 'Shipment status updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
