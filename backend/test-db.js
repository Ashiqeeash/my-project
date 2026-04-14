const db = require('./config/db');

async function testQuery() {
    try {
        const [rows] = await db.query('SELECT 1');
        console.log('Database connection successful:', rows);
        const [tables] = await db.query('SHOW TABLES');
        console.log('Tables:', tables.map(t => Object.values(t)[0]));
    } catch (err) {
        console.error('Database connection failed:', err);
    } finally {
        process.exit();
    }
}

testQuery();
