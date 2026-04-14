const db = require('../config/db');

exports.getPayments = async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT p.*, o.customer_name, o.total_amount 
            FROM payments p
            JOIN orders o ON p.order_id = o.id
            ORDER BY p.created_at DESC
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updatePaymentStatus = async (req, res) => {
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();
        const { id } = req.params;
        const { payment_status } = req.body;

        // Update payment table
        await connection.execute(
            'UPDATE payments SET payment_status = ? WHERE id = ?',
            [payment_status, id]
        );

        // Also update order table payment_status if it's "Paid"
        if (payment_status === 'Paid') {
            const [payment] = await connection.execute('SELECT order_id FROM payments WHERE id = ?', [id]);
            if (payment.length > 0) {
                await connection.execute(
                    'UPDATE orders SET payment_status = "Paid" WHERE id = ?',
                    [payment[0].order_id]
                );
            }
        }

        await connection.commit();
        res.json({ message: 'Payment status updated' });
    } catch (err) {
        await connection.rollback();
        res.status(500).json({ error: err.message });
    } finally {
        connection.release();
    }
};
