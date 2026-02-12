const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    description: {
        type: String,
        trim: true
    },
    slug: {
        type: String,
        lowercase: true,
        unique: true
    }
}, { timestamps: true });

// Pre-save middleware to create slug from name
categorySchema.pre('save', function (next) {
    if (this.isModified('name')) {
        this.slug = this.name.toLowerCase().split(' ').join('-');
    }
    // Mongoose sync middleware must call next
    next();
});

module.exports = mongoose.model('Category', categorySchema);
