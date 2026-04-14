const db = require('../config/db');

exports.getAllCoupons = async (req, res) => {
    try {
        const [coupons] = await db.query('SELECT * FROM coupons ORDER BY created_at DESC');
        res.json(coupons);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createCoupon = async (req, res) => {
    try {
        const { code, discount_type, discount_value, expiry_date, status } = req.body;
        await db.query(
            'INSERT INTO coupons (code, discount_type, discount_value, expiry_date, status) VALUES (?, ?, ?, ?, ?)',
            [code, discount_type, discount_value, expiry_date, status]
        );
        res.status(201).json({ message: 'Coupon created' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateCoupon = async (req, res) => {
    try {
        const { code, discount_type, discount_value, expiry_date, status } = req.body;
        await db.query(
            'UPDATE coupons SET code=?, discount_type=?, discount_value=?, expiry_date=?, status=? WHERE id=?',
            [code, discount_type, discount_value, expiry_date, status, req.params.id]
        );
        res.json({ message: 'Coupon updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteCoupon = async (req, res) => {
    try {
        await db.query('DELETE FROM coupons WHERE id = ?', [req.params.id]);
        res.json({ message: 'Coupon deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
