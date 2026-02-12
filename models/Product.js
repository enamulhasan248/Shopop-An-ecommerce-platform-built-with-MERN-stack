const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    title: { type: String, required: [true, 'Product title is required'] },
    description: { type: String, required: [true, 'Description is required'] },
    price: { type: Number, required: [true, 'Price is required'], min: [0, 'Price cannot be negative'] },
    stockQuantity: { type: Number, required: [true, 'Stock quantity is required'], min: [0, 'Stock cannot be negative'] },
    category: { type: String, required: [true, 'Category is required'] },
    imageUrl: {
        type: String,
        default: 'https://via.placeholder.com/400x300?text=No+Image'
    },
    isFeatured: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
