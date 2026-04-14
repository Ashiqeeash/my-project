const db = require('./config/db');
async function fix() {
    try {
        await db.execute("UPDATE categories SET name = 'Vegetables' WHERE name = 'Fresh Vegetables'");
        await db.execute("UPDATE categories SET name = 'Fruits' WHERE name = 'Organic Fruits'");
        console.log('Fixed categories');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}
fix();
