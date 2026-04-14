const db = require('../config/db');

exports.getProducts = async (req, res) => {
    try {
        const { category } = req.query;
        console.log('Fetching products for category:', category || 'All');
        let query = `
            SELECT p.*, c.name as category_name 
            FROM products p 
            LEFT JOIN categories c ON p.category_id = c.id
        `;
        let params = [];

        if (category) {
            query += ' WHERE c.name = ?';
            params.push(category);
        }

        const [rows] = await db.execute(query, params);
        console.log(`Found ${rows.length} products`);
        res.json(rows);
    } catch (err) {
        console.error('Error in getProducts:', err);
        res.status(500).json({ error: err.message });
    }
};

exports.getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await db.execute('SELECT * FROM products WHERE id = ?', [id]);
        if (rows.length === 0) return res.status(404).json({ message: 'Product not found' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getCategoryId = async (categoryName) => {
    if (!categoryName) return null;
    const [rows] = await db.execute('SELECT id FROM categories WHERE name = ?', [categoryName]);
    if (rows.length > 0) {
        return rows[0].id;
    } else {
        const [result] = await db.execute('INSERT INTO categories (name, status) VALUES (?, ?)', [categoryName, 'active']);
        return result.insertId;
    }
};

exports.createProduct = async (req, res) => {
    try {
        const { category_name, name, description, price, stock, status, badge } = req.body;
        const category_id = await getCategoryId(category_name);
        const image = req.file ? req.file.filename : null;
        await db.execute(
            'INSERT INTO products (category_id, name, description, price, stock, image, status, badge) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [category_id, name || '', description || '', price || 0, stock || 0, image, status || 'active', badge || null]
        );
        res.status(201).json({ message: 'Product created' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { category_name, name, description, price, stock, status, badge } = req.body;
        const category_id = await getCategoryId(category_name);

        let query = 'UPDATE products SET category_id = ?, name = ?, description = ?, price = ?, stock = ?, status = ?, badge = ?';
        let params = [category_id, name || '', description || '', price || 0, stock || 0, status || 'active', badge || null];

        if (req.file) {
            query += ', image = ?';
            params.push(req.file.filename);
        }

        query += ' WHERE id = ?';
        params.push(id);

        await db.execute(query, params);
        res.json({ message: 'Product updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        await db.execute('DELETE FROM products WHERE id = ?', [id]);
        res.json({ message: 'Product deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
