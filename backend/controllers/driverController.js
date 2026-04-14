const db = require('../config/db');

exports.getAllDrivers = async (req, res) => {
    try {
        const [drivers] = await db.query('SELECT * FROM drivers');
        res.json(drivers);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.addDriver = async (req, res) => {
    const { name, phone, vehicle_id, status } = req.body;
    try {
        const [result] = await db.query('INSERT INTO drivers (name, phone, vehicle_id, status) VALUES (?, ?, ?, ?)', [name, phone, vehicle_id, status]);
        res.status(201).json({ id: result.insertId, name, phone, vehicle_id, status });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateDriver = async (req, res) => {
    const { name, phone, vehicle_id, status } = req.body;
    try {
        await db.query('UPDATE drivers SET name = ?, phone = ?, vehicle_id = ?, status = ? WHERE id = ?', [name, phone, vehicle_id, status, req.params.id]);
        res.json({ message: 'Driver updated successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteDriver = async (req, res) => {
    try {
        await db.query('DELETE FROM drivers WHERE id = ?', [req.params.id]);
        res.json({ message: 'Driver deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
