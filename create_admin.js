const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User.js');
const Product = require('./models/Product.js');
const connectDB = require('./config/db.js');

dotenv.config();

const run = async () => {
    try {
        await connectDB();
        console.log('Connected.');

        // Check/Create Admin
        console.log('Checking for admin...');
        const adminExists = await User.findOne({ email: 'admin@example.com' });
        if (adminExists) {
            console.log('Admin user already exists.');
        } else {
            console.log('Creating admin user...');
            try {
                await User.create({
                    name: 'Admin User',
                    email: 'admin@example.com',
                    password: 'password123',
                    role: 'Admin',
                    profileImage: 'https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff'
                });
                console.log('Admin user created.');
            } catch (createErr) {
                console.error('User.create failed:', createErr.message);
                console.error('Stack:', createErr.stack);
                // Continue to products if user creation fails? No, better to see error.
            }
        }

        // Check/Create Products
        console.log('Checking for products...');
        const productCount = await Product.countDocuments();
        if (productCount === 0) {
            console.log('Creating sample products...');
            const sampleProducts = [
                {
                    title: 'Premium Wireless Headphones',
                    description: 'Experience crystal clear sound with our premium noise-cancelling headphones. Features 30-hour battery life and ultra-comfortable ear cushions.',
                    price: 299.99,
                    stockQuantity: 50,
                    category: 'Electronics',
                    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
                    isFeatured: true
                },
                {
                    title: 'Minimalist Smart Watch',
                    description: 'Track your fitness, notifications, and sleep with this sleek smart watch. Water-resistant and compatible with iOS and Android.',
                    price: 199.50,
                    stockQuantity: 30,
                    category: 'Electronics',
                    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
                    isFeatured: true
                },
                {
                    title: 'Vintage Denim Jacket',
                    description: 'Classic denim jacket with a vintage wash. Perfect for layering in any season. Made from 100% organic cotton.',
                    price: 89.00,
                    stockQuantity: 100,
                    category: 'Clothing',
                    imageUrl: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
                    isFeatured: false
                },
                {
                    title: 'Urban Backpack',
                    description: 'Durable and stylish backpack for your daily commute. Features a padded laptop compartment and water-resistant material.',
                    price: 65.00,
                    stockQuantity: 45,
                    category: 'Accessories',
                    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
                    isFeatured: false
                }
            ];
            try {
                await Product.insertMany(sampleProducts);
                console.log('Sample products created.');
            } catch (prodErr) {
                console.error('Product insert failed:', prodErr.message);
            }
        }

        process.exit(0);
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
};

run();
