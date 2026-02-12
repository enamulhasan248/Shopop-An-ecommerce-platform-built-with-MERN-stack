import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCart, removeFromCart, addToCart, clearCart } from '../features/cartSlice';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, CreditCard, ArrowRight } from 'lucide-react';
import api from '../services/api';
import { toast } from 'react-toastify';
import { getImageUrl } from '../utils/imageUrl';

const Cart = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { cartItems, totalPrice, loading } = useSelector((state) => state.cart);

    useEffect(() => {
        dispatch(fetchCart());
    }, [dispatch]);

    const handleQuantity = (item, type) => {
        const newQty = type === 'inc' ? item.quantity + 1 : item.quantity - 1;
        if (newQty > 0 && newQty <= item.productId.stockQuantity) {
            dispatch(addToCart({ productId: item.productId._id, quantity: newQty }));
        }
    };

    const handleCheckout = async () => {
        try {
            const response = await api.post('/orders');
            toast.success('Order placed successfully!');
            dispatch(clearCart());
            navigate('/orders');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Checkout failed');
        }
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Loading cart...</div>;

    if (cartItems.length === 0) {
        return (
            <div className="text-center py-16">
                <div className="bg-sorbet-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CreditCard className="w-10 h-10 text-sorbet-400" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
                <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
                <Link to="/products" className="btn-primary inline-flex items-center">
                    Start Shopping <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
            </div>
        );
    }

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Shopping Cart</h1>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Cart Items */}
                <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="divide-y divide-gray-100">
                        {cartItems.map((item) => (
                            <div key={item._id} className="p-6 flex items-center gap-6">
                                <img src={getImageUrl(item.productId.imageUrl)} alt={item.productId.title} className="w-24 h-24 object-cover rounded-lg bg-gray-50" />

                                <div className="flex-1">
                                    <h3 className="font-bold text-gray-800 mb-1">{item.productId.title}</h3>
                                    <p className="text-sm text-gray-500 mb-2">Unit Price: ${item.productId.price.toFixed(2)}</p>
                                    <p className={`text-xs ${item.productId.stockQuantity < 5 ? 'text-red-500' : 'text-green-500'}`}>
                                        {item.productId.stockQuantity} in stock
                                    </p>
                                </div>

                                {/* Quantity */}
                                <div className="flex items-center border border-gray-200 rounded-lg">
                                    <button onClick={() => handleQuantity(item, 'dec')} className="p-2 hover:bg-gray-50 text-gray-600" disabled={item.quantity <= 1}><Minus className="w-4 h-4" /></button>
                                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                                    <button onClick={() => handleQuantity(item, 'inc')} className="p-2 hover:bg-gray-50 text-gray-600" disabled={item.quantity >= item.productId.stockQuantity}><Plus className="w-4 h-4" /></button>
                                </div>

                                <div className="text-right min-w-[80px]">
                                    <div className="font-bold text-gray-900 mb-2">${(item.productId.price * item.quantity).toFixed(2)}</div>
                                    <button
                                        onClick={() => dispatch(removeFromCart(item._id))}
                                        className="text-red-400 hover:text-red-600 p-1 rounded-full hover:bg-red-50 transition-colors"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Summary */}
                <div className="w-full lg:w-96">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
                        <h2 className="text-lg font-bold text-gray-800 mb-6">Order Summary</h2>

                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>${totalPrice.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Shipping</span>
                                <span className="text-green-600">Free</span>
                            </div>
                            <div className="border-t border-gray-100 pt-4 flex justify-between font-bold text-xl text-gray-900">
                                <span>Total</span>
                                <span>${totalPrice.toFixed(2)}</span>
                            </div>
                        </div>

                        <button
                            onClick={handleCheckout}
                            className="w-full btn-primary py-4 font-bold text-lg shadow-lg hover:shadow-xl transition-all"
                        >
                            Checkout Now
                        </button>
                        <p className="text-xs text-center text-gray-400 mt-4">Safe & Secure Payment</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
