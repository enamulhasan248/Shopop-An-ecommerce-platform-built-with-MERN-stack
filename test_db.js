const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

console.log('URI:', process.env.MONGO_URI ? 'Loaded' : 'Missing');

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Connected!');
        process.exit(0);
    })
    .catch((err) => {
        console.error('Error:', err);
        process.exit(1);
    });
