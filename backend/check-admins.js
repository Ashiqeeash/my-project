const mysql = require('mysql2/promise');
require('dotenv').config();

async function checkAdmins() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME
    });

    try {
        const [rows] = await connection.query('SELECT name, email FROM admins');
        console.log('Admins in database:', rows);
    } catch (err) {
        console.error('Error checking admins:', err);
    } finally {
        await connection.end();
        process.exit();
    }
}

checkAdmins();
