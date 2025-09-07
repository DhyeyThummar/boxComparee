const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

class Database {
    constructor() {
        this.db = null;
        this.init();
    }

    init() {
        const dbPath = process.env.DATABASE_URL || './database.sqlite';
        
        this.db = new sqlite3.Database(dbPath, (err) => {
            if (err) {
                console.error('Error opening database:', err.message);
                process.exit(1);
            }
            console.log('Connected to SQLite database');
        });

        // Enable foreign keys
        this.db.run('PRAGMA foreign_keys = ON');
        
        // Initialize schema
        this.initSchema();
    }

    initSchema() {
        const schemaPath = path.join(__dirname, 'schema.sql');
        const schema = fs.readFileSync(schemaPath, 'utf8');
        
        this.db.exec(schema, (err) => {
            if (err) {
                console.error('Error initializing schema:', err.message);
                process.exit(1);
            }
            console.log('Database schema initialized');
            this.seedData();
        });
    }

    seedData() {
        // Check if we already have data
        this.db.get('SELECT COUNT(*) as count FROM subscription_boxes', (err, row) => {
            if (err) {
                console.error('Error checking data:', err.message);
                return;
            }
            
            if (row.count === 0) {
                this.insertSeedData();
            }
        });
    }

    insertSeedData() {
        const seedBoxes = [
            {
                name: 'Gourmet Kitchen Box',
                category: 'Food',
                price: 49.99,
                customization: 'Dietary preferences, spice level',
                image_url: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
                description: 'Artisanal ingredients and chef-curated recipes delivered monthly',
                features: JSON.stringify(['Premium ingredients', 'Recipe cards', 'Cooking tips', 'Seasonal themes'])
            },
            {
                name: 'Literary Adventures',
                category: 'Books',
                price: 24.99,
                customization: 'Genre preferences, reading level',
                image_url: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg',
                description: 'Discover new authors and hidden literary gems every month',
                features: JSON.stringify(['Curated selection', 'Author interviews', 'Reading guides', 'Bookmarks'])
            },
            {
                name: 'Beauty Essentials Pro',
                category: 'Beauty',
                price: 39.99,
                customization: 'Skin type, color preferences',
                image_url: 'https://images.pexels.com/photos/3785147/pexels-photo-3785147.jpeg',
                description: 'Professional-grade beauty products and skincare essentials',
                features: JSON.stringify(['Full-size products', 'Brand exclusives', 'Tutorial videos', 'Sample sizes'])
            },
            {
                name: 'FitLife Gear',
                category: 'Fitness',
                price: 34.99,
                customization: 'Fitness level, equipment preferences',
                image_url: 'https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg',
                description: 'Workout gear, supplements, and fitness accessories for every level',
                features: JSON.stringify(['Quality equipment', 'Nutrition guides', 'Workout plans', 'Progress tracking'])
            },
            {
                name: 'Tech Innovators Box',
                category: 'Tech',
                price: 69.99,
                customization: 'Tech interests, experience level',
                image_url: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg',
                description: 'Latest gadgets, accessories, and tech tools for enthusiasts',
                features: JSON.stringify(['Cutting-edge gadgets', 'Early access', 'Tech tutorials', 'Community access'])
            },
            {
                name: 'Mindful Living',
                category: 'Lifestyle',
                price: 29.99,
                customization: 'Wellness goals, interests',
                image_url: 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg',
                description: 'Wellness products, mindfulness tools, and lifestyle essentials',
                features: JSON.stringify(['Wellness products', 'Meditation guides', 'Eco-friendly items', 'Self-care tools'])
            }
        ];

        seedBoxes.forEach(box => {
            // Get category ID
            this.db.get('SELECT id FROM categories WHERE name = ?', [box.category], (err, category) => {
                if (err) {
                    console.error('Error finding category:', err.message);
                    return;
                }

                if (category) {
                    this.db.run(`
                        INSERT INTO subscription_boxes 
                        (name, category_id, price, customization, image_url, description, features)
                        VALUES (?, ?, ?, ?, ?, ?, ?)
                    `, [
                        box.name,
                        category.id,
                        box.price,
                        box.customization,
                        box.image_url,
                        box.description,
                        box.features
                    ], (err) => {
                        if (err) {
                            console.error('Error inserting box:', err.message);
                        }
                    });
                }
            });
        });

        console.log('Seed data inserted');
    }

    // Helper methods for common queries
    run(sql, params = []) {
        return new Promise((resolve, reject) => {
            this.db.run(sql, params, function(err) {
                if (err) {
                    reject(err);
                } else {
                    resolve({ id: this.lastID, changes: this.changes });
                }
            });
        });
    }

    get(sql, params = []) {
        return new Promise((resolve, reject) => {
            this.db.get(sql, params, (err, row) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(row);
                }
            });
        });
    }

    all(sql, params = []) {
        return new Promise((resolve, reject) => {
            this.db.all(sql, params, (err, rows) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(rows);
                }
            });
        });
    }

    close() {
        return new Promise((resolve, reject) => {
            this.db.close((err) => {
                if (err) {
                    reject(err);
                } else {
                    resolve();
                }
            });
        });
    }
}

module.exports = new Database();