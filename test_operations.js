const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User.js');
const Product = require('./models/Product.js');
const connectDB = require('./config/db.js');

dotenv.config();

console.log('Starting test_operations...');

const run = async () => {
    try {
        console.log('Calling connectDB...');
        await connectDB();
        console.log('Connected via connectDB.');

        console.log('Querying User...');
        const user = await User.findOne({ email: 'admin@example.com' });
        console.log('User query result:', user ? 'Found' : 'Not Found');

        console.log('Querying Product...');
        const count = await Product.countDocuments();
        console.log('Product count:', count);

        console.log('Success!');
        process.exit(0);
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
};

run();
