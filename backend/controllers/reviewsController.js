const db = require('../config/db');

exports.getAllReviews = async (req, res) => {
    try {
        const [reviews] = await db.query(`
            SELECT r.*, p.name as product_name, u.name as user_name 
            FROM reviews r 
            LEFT JOIN products p ON r.product_id = p.id 
            LEFT JOIN users u ON r.user_id = u.id 
            ORDER BY r.created_at DESC
        `);
        res.json(reviews);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateReviewStatus = async (req, res) => {
    try {
        const { status } = req.body;
        await db.query('UPDATE reviews SET status = ? WHERE id = ?', [status, req.params.id]);
        res.json({ message: 'Review status updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteReview = async (req, res) => {
    try {
        await db.query('DELETE FROM reviews WHERE id = ?', [req.params.id]);
        res.json({ message: 'Review deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
