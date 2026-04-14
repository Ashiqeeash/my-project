const db = require('../config/db');

exports.getAllVehicles = async (req, res) => {
    try {
        const [vehicles] = await db.query('SELECT * FROM vehicles');
        res.json(vehicles);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.addVehicle = async (req, res) => {
    const { type, plate_number, capacity, status, image } = req.body;
    try {
        const [result] = await db.query('INSERT INTO vehicles (type, plate_number, capacity, status, image) VALUES (?, ?, ?, ?, ?)', [type, plate_number, capacity, status, image]);
        res.status(201).json({ id: result.insertId, type, plate_number, capacity, status, image });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateVehicle = async (req, res) => {
    const { type, plate_number, capacity, status } = req.body;
    try {
        await db.query('UPDATE vehicles SET type = ?, plate_number = ?, capacity = ?, status = ? WHERE id = ?', [type, plate_number, capacity, status, req.params.id]);
        res.json({ message: 'Vehicle updated successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteVehicle = async (req, res) => {
    try {
        await db.query('DELETE FROM vehicles WHERE id = ?', [req.params.id]);
        res.json({ message: 'Vehicle deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
