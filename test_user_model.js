const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User.js');

dotenv.config();

console.log('URI:', process.env.MONGO_URI ? 'Loaded' : 'Missing');

mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log('Connected!');
        console.log('User model loaded:', !!User);
        process.exit(0);
    })
    .catch((err) => {
        console.error('Error:', err);
        process.exit(1);
    });
