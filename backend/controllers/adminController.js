const db = require('../config/db');
const bcrypt = require('bcryptjs');

exports.getAllAdmins = async (req, res) => {
    try {
        const [admins] = await db.query('SELECT id, name, email, role, status, created_at FROM admins');
        res.json(admins);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createAdmin = async (req, res) => {
    try {
        const { name, email, password, role, status } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);

        await db.query(
            'INSERT INTO admins (name, email, password, role, status) VALUES (?, ?, ?, ?, ?)',
            [name, email, hashedPassword, role, status]
        );
        res.status(201).json({ message: 'Admin created' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateAdmin = async (req, res) => {
    try {
        const { name, email, role, status } = req.body;
        // Password update should probably be separate or conditional, skipping for simplicity here
        await db.query(
            'UPDATE admins SET name=?, email=?, role=?, status=? WHERE id=?',
            [name, email, role, status, req.params.id]
        );
        res.json({ message: 'Admin updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteAdmin = async (req, res) => {
    try {
        await db.query('DELETE FROM admins WHERE id = ?', [req.params.id]);
        res.json({ message: 'Admin deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
