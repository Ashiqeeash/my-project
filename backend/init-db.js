const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function initDB() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        multipleStatements: true
    });

    try {
        const sql = fs.readFileSync(path.join(__dirname, 'ecommerce_db.sql'), 'utf8');
        await connection.query(sql);
        console.log('✅ Database and Tables created successfully!');

        // Now seed the admin
        const bcrypt = require('bcryptjs');
        const hashedPassword = await bcrypt.hash('admin123', 10);
        await connection.query('USE ecommerce_db');
        const admins = [
            ['Admin', 'admin@example.com', hashedPassword],
            ['Admin', 'adminexample@gmail.com', hashedPassword]
        ];
        for (const admin of admins) {
            await connection.query(
                'INSERT IGNORE INTO admins (name, email, password) VALUES (?, ?, ?)',
                admin
            );
        }
        console.log('✅ Admins seeded: admin@example.com AND adminexample@gmail.com (Password: admin123)');

    } catch (err) {
        console.error('❌ Error initializing database:', err);
    } finally {
        await connection.end();
        process.exit();
    }
}

initDB();
