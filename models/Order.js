const mongoose = require('mongoose');
const Product = require('./Product');

const orderItemSchema = new mongoose.Schema({
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    title: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true }
});

const orderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [orderItemSchema],
    totalPrice: { type: Number, required: true, default: 0 },
    status: {
        type: String,
        enum: ['Pending', 'Shipped', 'Delivered', 'Cancelled'],
        default: 'Pending'
    }
}, { timestamps: true });

// ==========================================
// TRIGGER 1: Prevent Negative Inventory (Pre-Validate)
// ==========================================
orderSchema.pre('validate', async function () {
    for (let item of this.items) {
        const product = await Product.findById(item.productId);
        if (!product) throw new Error(`Product ${item.productId} not found`);
        if (product.stockQuantity < item.quantity) {
            throw new Error(`Insufficient stock for product: ${product.title}. Available: ${product.stockQuantity}`);
        }
    }
});

// ==========================================
// TRIGGER 2: Auto-Calculate Total Price & Decrease Stock (Pre-Save)
// ==========================================
orderSchema.pre('save', async function () {
    // 1. Calculate Total Price
    if (this.isModified('items')) {
        this.totalPrice = this.items.reduce((total, item) => {
            return total + (item.price * item.quantity);
        }, 0);
    }

    // 2. Decrease Stock on New Order
    if (this.isNew && this.status === 'Pending') {
        const stockUpdates = this.items.map(item => {
            return Product.findByIdAndUpdate(
                item.productId,
                { $inc: { stockQuantity: -item.quantity } }
                // Removed {new: true} as we don't need the result
            );
        });
        await Promise.all(stockUpdates);
    }
});

// ==========================================
// TRIGGER 4: Restock on Order Cancellation (Pre-FindOneAndUpdate)
// ==========================================
orderSchema.pre('findOneAndUpdate', async function () {
    const update = this.getUpdate();
    if (update.status === 'Cancelled' || (update.$set && update.$set.status === 'Cancelled')) {
        const orderId = this.getQuery()._id;
        const order = await this.model.findById(orderId);
        if (order && order.status !== 'Cancelled') {
            const stockUpdates = order.items.map(item => {
                return Product.findByIdAndUpdate(
                    item.productId,
                    { $inc: { stockQuantity: item.quantity } }
                );
            });
            await Promise.all(stockUpdates);
        }
    }
});

module.exports = mongoose.model('Order', orderSchema);
