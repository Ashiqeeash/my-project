const db = require('./config/db');
const bcrypt = require('bcryptjs');

async function seed() {
    try {
        const hashedPassword = await bcrypt.hash('admin123', 10);
        await db.execute(
            'INSERT IGNORE INTO admins (name, email, password) VALUES (?, ?, ?)',
            ['Admin', 'admin@example.com', hashedPassword]
        );
        console.log('Admin seeded successfully: admin@example.com / admin123');
        process.exit();
    } catch (err) {
        console.error('Error seeding admin:', err);
        process.exit(1);
    }
}

seed();
