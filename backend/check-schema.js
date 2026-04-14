
const db = require('./config/db');

async function testQuery() {
    try {
        const [rows] = await db.query('SELECT 1');
        console.log('✅ Database connection test successful.');

        // Check for deliveries table
        const [tables] = await db.query("SHOW TABLES LIKE 'deliveries'");
        if (tables.length > 0) {
            console.log('✅ Deliveries table exists.');
        } else {
            console.error('❌ Deliveries table missing!');
        }

        // Check for columns in deliveries table
        const [columns] = await db.query("SHOW COLUMNS FROM deliveries");
        console.log('Deliveries table columns:', columns.map(c => c.Field));

    } catch (err) {
        console.error('❌ Database connection or query failed:', err);
    } finally {
        process.exit();
    }
}

testQuery();
