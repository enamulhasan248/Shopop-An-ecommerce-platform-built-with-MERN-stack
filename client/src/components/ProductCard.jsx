import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../features/cartSlice';
import { toast } from 'react-toastify';
import { getImageUrl } from '../utils/imageUrl';

const ProductCard = ({ product }) => {
    const dispatch = useDispatch();

    const handleAddToCart = (e) => {
        e.preventDefault(); // Prevent navigation to details if clicking button
        if (product.stockQuantity > 0) {
            dispatch(addToCart({ productId: product._id, quantity: 1 }));
            toast.success('Added to cart!');
        } else {
            toast.error('Out of stock');
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden group">
            <Link to={`/product/${product._id}`}>
                <div className="relative aspect-video overflow-hidden bg-gray-100">
                    <img
                        src={getImageUrl(product.imageUrl)}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {product.stockQuantity === 0 && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <span className="text-white font-bold px-3 py-1 bg-red-500 rounded-full text-sm">Out of Stock</span>
                        </div>
                    )}
                </div>
                <div className="p-4">
                    <div className="text-xs text-sorbet-500 font-medium mb-1 uppercase tracking-wide">{product.category}</div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2 truncate group-hover:text-sorbet-600 transition-colors">{product.title}</h3>
                    <div className="flex items-center justify-between mt-4">
                        <span className="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
                        <button
                            onClick={handleAddToCart}
                            disabled={product.stockQuantity === 0}
                            className={`p-2 rounded-full transition-colors ${product.stockQuantity > 0
                                ? 'bg-gray-100 text-gray-600 hover:bg-sorbet-500 hover:text-white'
                                : 'bg-gray-50 text-gray-300 cursor-not-allowed'
                                }`}
                        >
                            <ShoppingCart className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </Link>
        </div>
    );
};

export default ProductCard;
