const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { protect } = require('../middleware/authMiddleware');

// All cart routes require authentication
router.use(protect);

// @route   GET /api/cart
// @desc    Get user's cart
// @access  Private
router.get('/', async (req, res) => {
    try {
        let cart = await Cart.findOne({ userId: req.user._id }).populate('items.productId', 'title price imageUrl stockQuantity');
        if (!cart) {
            cart = { userId: req.user._id, items: [] };
        }
        res.json(cart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/cart
// @desc    Add item to cart or update quantity
// @access  Private
router.post('/', async (req, res) => {
    try {
        const { productId, quantity } = req.body;

        // Validate product exists and has sufficient stock
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        if (product.stockQuantity < quantity) {
            return res.status(400).json({ message: `Insufficient stock. Only ${product.stockQuantity} available.` });
        }

        let cart = await Cart.findOne({ userId: req.user._id });

        if (!cart) {
            // Create new cart
            cart = await Cart.create({
                userId: req.user._id,
                items: [{ productId, quantity }]
            });
        } else {
            // Check if item already exists in cart
            const existingItemIndex = cart.items.findIndex(
                item => item.productId.toString() === productId
            );

            if (existingItemIndex > -1) {
                // Update quantity
                const newQuantity = quantity;
                if (product.stockQuantity < newQuantity) {
                    return res.status(400).json({ message: `Insufficient stock. Only ${product.stockQuantity} available.` });
                }
                cart.items[existingItemIndex].quantity = newQuantity;
            } else {
                // Add new item
                cart.items.push({ productId, quantity });
            }

            await cart.save();
        }

        // Return populated cart
        cart = await Cart.findOne({ userId: req.user._id }).populate('items.productId', 'title price imageUrl stockQuantity');
        res.json(cart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   DELETE /api/cart/:itemId
// @desc    Remove item from cart
// @access  Private
router.delete('/:itemId', async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.user._id });
        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }

        cart.items = cart.items.filter(item => item._id.toString() !== req.params.itemId);
        await cart.save();

        const updatedCart = await Cart.findOne({ userId: req.user._id }).populate('items.productId', 'title price imageUrl stockQuantity');
        res.json(updatedCart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   DELETE /api/cart
// @desc    Clear entire cart
// @access  Private
router.delete('/', async (req, res) => {
    try {
        await Cart.findOneAndDelete({ userId: req.user._id });
        res.json({ message: 'Cart cleared' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
