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
        console.log('Checking for missing columns in admins table...');

        // Add role column
        try {
            await connection.query("ALTER TABLE admins ADD COLUMN role VARCHAR(50) DEFAULT 'Admin'");
            console.log('✅ Added role column to admins table');
        } catch (err) {
            if (err.code === 'ER_DUP_COLUMN_NAME') {
                console.log('ℹ️ role column already exists');
            } else {
                throw err;
            }
        }

        // Add status column
        try {
            await connection.query("ALTER TABLE admins ADD COLUMN status ENUM('active', 'inactive') DEFAULT 'active'");
            console.log('✅ Added status column to admins table');
        } catch (err) {
            if (err.code === 'ER_DUP_COLUMN_NAME') {
                console.log('ℹ️ status column already exists');
            } else {
                throw err;
            }
        }

    } catch (err) {
        console.error('❌ Error migrating admins table:', err);
    } finally {
        await connection.end();
        process.exit();
    }
}

migrate();
