const db = require('../config/db');

exports.getAllInvoices = async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT o.*, u.name as user_name 
            FROM orders o 
            LEFT JOIN users u ON o.user_id = u.id
            ORDER BY o.created_at DESC
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getInvoiceById = async (req, res) => {
    try {
        const { id } = req.params;

        const [orders] = await db.execute(`
            SELECT o.*, u.name as user_name, u.email as user_email, u.phone as user_phone
            FROM orders o 
            LEFT JOIN users u ON o.user_id = u.id
            WHERE o.id = ?
        `, [id]);

        if (orders.length === 0) {
            return res.status(404).json({ message: 'Invoice not found' });
        }

        const [items] = await db.execute(`
            SELECT oi.*, p.name as product_name, p.image as product_image
            FROM order_items oi
            LEFT JOIN products p ON oi.product_id = p.id
            WHERE oi.order_id = ?
        `, [id]);

        const [payments] = await db.execute(`
            SELECT * FROM payments WHERE order_id = ?
        `, [id]);

        res.json({
            ...orders[0],
            items,
            payment: payments[0] || null
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createInvoice = async (req, res) => {
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();
        const {
            customer_name,
            customer_email,
            customer_phone,
            shipping_address,
            items,
            payment_method,
            payment_status = 'Pending' // Default for new invoices
        } = req.body;

        // Calculate total amount from items
        const total_amount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        // 1. Create Order
        const [orderResult] = await connection.execute(
            'INSERT INTO orders (customer_name, customer_email, customer_phone, shipping_address, total_amount, payment_status, order_status) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [customer_name, customer_email, customer_phone, shipping_address, total_amount, payment_status, 'Pending']
        );
        const orderId = orderResult.insertId;

        // 2. Insert Order Items
        for (const item of items) {
            await connection.execute(
                'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
                [orderId, item.product_id || null, item.quantity, item.price]
            );
        }

        // 3. Create Payment Record
        await connection.execute(
            'INSERT INTO payments (order_id, payment_method, payment_status, amount) VALUES (?, ?, ?, ?)',
            [orderId, payment_method, payment_status, total_amount]
        );

        // 4. Create Delivery Record
        await connection.execute(
            'INSERT INTO deliveries (order_id, delivery_status) VALUES (?, ?)',
            [orderId, 'Assigned']
        );

        await connection.commit();
        res.status(201).json({ message: 'Invoice created successfully', orderId });
    } catch (err) {
        console.error("Error creating invoice:", err);
        await connection.rollback();
        res.status(500).json({ error: err.message });
    } finally {
        connection.release();
    }
};

exports.updateInvoiceStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { payment_status, order_status } = req.body;

        const updates = [];
        const values = [];

        if (payment_status) {
            updates.push('payment_status = ?');
            values.push(payment_status);
        }
        if (order_status) {
            updates.push('order_status = ?');
            values.push(order_status);
        }

        if (updates.length > 0) {
            values.push(id);
            await db.execute(`UPDATE orders SET ${updates.join(', ')} WHERE id = ?`, values);

            // Sync payment record if payment_status changed
            if (payment_status) {
                await db.execute('UPDATE payments SET payment_status = ? WHERE order_id = ?', [payment_status, id]);
            }
        }

        res.json({ message: 'Invoice status updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteInvoice = async (req, res) => {
    try {
        const { id } = req.params;
        await db.execute('DELETE FROM orders WHERE id = ?', [id]);
        res.json({ message: 'Invoice deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
