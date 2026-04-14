const mysql = require('mysql2/promise');
require('dotenv').config();

async function migrate() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME
    });

    try {
        await connection.query('ALTER TABLE products ADD COLUMN badge VARCHAR(50) DEFAULT NULL');
        console.log('✅ Added badge column to products table');
    } catch (err) {
        if (err.code === 'ER_DUP_COLUMN_NAME') {
            console.log('ℹ️ Badge column already exists');
        } else {
            console.error('❌ Error migrating:', err);
        }
    } finally {
        await connection.end();
        process.exit();
    }
}

migrate();
