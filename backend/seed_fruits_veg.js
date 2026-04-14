const db = require('./config/db');

async function seedFruitsVeg() {
    try {
        console.log('Starting Fruit & Vegetable Seeding...');

        // 1. Clear existing products and categories
        // We disable foreign key checks to truncate tables easily
        await db.execute('SET FOREIGN_KEY_CHECKS = 0');
        await db.execute('TRUNCATE TABLE order_items');
        await db.execute('TRUNCATE TABLE reviews');
        await db.execute('TRUNCATE TABLE products');
        await db.execute('TRUNCATE TABLE categories');
        await db.execute('SET FOREIGN_KEY_CHECKS = 1');

        console.log('✅ Existing products and categories cleared.');

        // 2. Insert Categories
        const categories = [
            'Fresh Vegetables',
            'Organic Fruits',
            'Seasonal Picks',
            'Berries & Melons',
            'Exotic Fruits',
            'Leafy Greens',
            'new',
            'supplymental food',
            'organic food'
        ];

        const categoryMap = {};
        for (const cat of categories) {
            const [result] = await db.execute('INSERT INTO categories (name, status) VALUES (?, ?)', [cat, 'active']);
            categoryMap[cat] = result.insertId;
        }

        console.log('✅ Categories inserted.');

        // 3. Insert Products
        const products = [
            {
                name: 'Fresh Organic Carrots',
                description: 'Sweet and crunchy organic carrots, perfect for snacking or juices.',
                price: 2.99,
                stock: 100,
                category: 'Fresh Vegetables',
                badge: 'Organic'
            },
            {
                name: 'Red Gala Apples',
                description: 'Crisp and sweet red gala apples directly from the orchard.',
                price: 1.49,
                stock: 150,
                category: 'Organic Fruits',
                badge: 'Hot'
            },
            {
                name: 'Baby Spinach Pack',
                description: 'Pre-washed tender baby spinach leaves for your healthy salads.',
                price: 3.50,
                stock: 80,
                category: 'Leafy Greens',
                badge: 'Fresh'
            },
            {
                name: 'Ripe Cavendish Bananas',
                description: 'A bunch of perfectly ripe, high-potassium bananas.',
                price: 0.99,
                stock: 200,
                category: 'Organic Fruits',
                badge: 'Sale'
            },
            {
                name: 'Seedless Red Grapes',
                description: 'Sweet and juicy seedless red grapes, great for kids.',
                price: 4.99,
                stock: 60,
                category: 'Berries & Melons',
                badge: 'Hot'
            },
            {
                name: 'Organic Broccoli Florets',
                description: 'High-quality organic broccoli, rich in vitamins.',
                price: 3.25,
                stock: 90,
                category: 'Fresh Vegetables',
                badge: 'Organic'
            },
            {
                name: 'Vine-Ripened Tomatoes',
                description: 'Fresh and juicy tomatoes ripened on the vine for maximum flavor.',
                price: 2.50,
                stock: 120,
                category: 'Fresh Vegetables',
                badge: 'New'
            },
            {
                name: 'Fresh Strawberries',
                description: 'Sweet and aromatic fresh strawberries, picked daily.',
                price: 5.99,
                stock: 40,
                category: 'Berries & Melons',
                badge: 'Limited'
            },
            {
                name: 'Dragon Fruit (Pitaya)',
                description: 'Vibrant and exotic dragon fruit with a subtle sweet taste.',
                price: 6.50,
                stock: 30,
                category: 'Exotic Fruits',
                badge: 'Exotic'
            },
            {
                name: 'Sweet Corn Cobs',
                description: 'Freshly harvested sweet corn, perfect for grilling.',
                price: 1.20,
                stock: 100,
                category: 'Seasonal Picks',
                badge: 'Seasonal'
            },
            {
                name: 'New Product Test',
                description: 'A brand new product arrival.',
                price: 10.00,
                stock: 50,
                category: 'new',
                badge: 'New'
            },
            {
                name: 'Protein Supplement',
                description: 'High quality protein powder.',
                price: 25.00,
                stock: 50,
                category: 'supplymental food',
                badge: 'Best Seller'
            },
            {
                name: 'Organic Kale',
                description: 'Fresh organic kale.',
                price: 3.00,
                stock: 50,
                category: 'organic food',
                badge: 'Organic'
            }
        ];

        for (const prod of products) {
            await db.execute(
                'INSERT INTO products (category_id, name, description, price, stock, status, badge) VALUES (?, ?, ?, ?, ?, ?, ?)',
                [categoryMap[prod.category], prod.name, prod.description, prod.price, prod.stock, 'active', prod.badge]
            );
        }

        console.log('✅ Fruit & Vegetable products inserted.');
        process.exit();
    } catch (err) {
        console.error('❌ Error seeding data:', err);
        process.exit(1);
    }
}

seedFruitsVeg();
