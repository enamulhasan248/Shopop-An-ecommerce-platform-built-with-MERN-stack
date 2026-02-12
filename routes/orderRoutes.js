const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { protect, admin } = require('../middleware/authMiddleware');

// All order routes require authentication
router.use(protect);

// @route   POST /api/orders
// @desc    Create an order from user's cart (with fraud check)
// @access  Private
router.post('/', async (req, res) => {
    try {
        // --- FRAUD CHECK: More than 3 cancelled orders in last 24 hours ---
        const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
        const cancelledCount = await Order.countDocuments({
            userId: req.user._id,
            status: 'Cancelled',
            updatedAt: { $gte: twentyFourHoursAgo }
        });

        if (cancelledCount >= 3) {
            return res.status(403).json({
                message: 'Suspicious activity detected. You have cancelled more than 3 orders in the last 24 hours. Please contact support.'
            });
        }

        // Get user's cart
        const cart = await Cart.findOne({ userId: req.user._id }).populate('items.productId');

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: 'Cart is empty' });
        }

        // Build order items & calculate total on server side (never trust frontend)
        const orderItems = [];
        for (const item of cart.items) {
            const product = item.productId;
            if (!product) {
                return res.status(400).json({ message: 'A product in your cart no longer exists' });
            }
            if (product.stockQuantity < item.quantity) {
                return res.status(400).json({
                    message: `Insufficient stock for "${product.title}". Available: ${product.stockQuantity}`
                });
            }
            orderItems.push({
                productId: product._id,
                title: product.title,
                quantity: item.quantity,
                price: product.price
            });
        }

        // --- PAYMENT SIMULATION ---
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Create the order (Mongoose triggers handle total calc & stock decrement)
        const order = await Order.create({
            userId: req.user._id,
            items: orderItems
        });

        // Clear the cart after successful order
        await Cart.findOneAndDelete({ userId: req.user._id });

        res.status(201).json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/orders
// @desc    Get logged-in user's orders
// @access  Private
router.get('/', async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/orders/all
// @desc    Get all orders (Admin)
// @access  Admin
router.get('/all', admin, async (req, res) => {
    try {
        const orders = await Order.find({}).populate('userId', 'name email').sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/orders/:id
// @desc    Get order by ID
// @access  Private
router.get('/:id', async (req, res) => {
    try {
        const order = await Order.findById(req.params.id).populate('userId', 'name email');

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        // Only allow the order owner or admin to view
        if (order.userId._id.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
            return res.status(403).json({ message: 'Not authorized' });
        }

        res.json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   PUT /api/orders/:id/status
// @desc    Update order status (Admin)
// @access  Admin
router.put('/:id/status', admin, async (req, res) => {
    try {
        const { status } = req.body;
        const validStatuses = ['Pending', 'Shipped', 'Delivered', 'Cancelled'];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({ message: `Invalid status. Must be one of: ${validStatuses.join(', ')}` });
        }

        // findOneAndUpdate triggers the pre hook for restock on cancellation
        const order = await Order.findOneAndUpdate(
            { _id: req.params.id },
            { status },
            { new: true }
        );

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
