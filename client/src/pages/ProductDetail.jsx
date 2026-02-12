import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../features/cartSlice';
import api from '../services/api';
import { ShoppingCart, Minus, Plus, ArrowLeft } from 'lucide-react';
import { toast } from 'react-toastify';
import { getImageUrl } from '../utils/imageUrl';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await api.get(`/products/${id}`);
                setProduct(response.data);
            } catch (error) {
                toast.error('Product not found');
                navigate('/products');
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id, navigate]);

    const handleQuantityChange = (type) => {
        if (type === 'dec' && quantity > 1) setQuantity(q => q - 1);
        if (type === 'inc' && product && quantity < product.stockQuantity) setQuantity(q => q + 1);
    };

    const handleAddToCart = () => {
        if (product && product.stockQuantity > 0) {
            dispatch(addToCart({ productId: product._id, quantity }));
            toast.success('Added to cart!');
        }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-12 h-12 border-4 border-sorbet-500 border-t-transparent rounded-full animate-spin"></div></div>;

    if (!product) return null;

    return (
        <div className="max-w-6xl mx-auto">
            <button onClick={() => navigate(-1)} className="flex items-center text-gray-500 hover:text-sorbet-500 mb-6 transition-colors">
                <ArrowLeft className="w-5 h-5 mr-2" /> Back to Products
            </button>

            <div className="bg-white rounded-2xl shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
                {/* Image */}
                <div className="bg-gray-50 rounded-xl overflow-hidden flex items-center justify-center p-4">
                    <img src={getImageUrl(product.imageUrl)} alt={product.title} className="max-h-[500px] object-contain hover:scale-105 transition-transform duration-500" />
                </div>

                {/* Info */}
                <div className="flex flex-col justify-center">
                    <div className="text-sm font-bold text-sorbet-500 uppercase tracking-wider mb-2">{product.category}</div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.title}</h1>
                    <div className="text-3xl font-bold text-gray-800 mb-6">${product.price.toFixed(2)}</div>

                    <p className="text-gray-600 mb-8 leading-relaxed">
                        {product.description}
                    </p>

                    <div className="border-t border-b border-gray-100 py-6 mb-8 space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="font-medium text-gray-700">Stock Status:</span>
                            <span className={`font-semibold ${product.stockQuantity > 0 ? 'text-green-500' : 'text-red-500'}`}>
                                {product.stockQuantity > 0 ? 'In Stock' : 'Out of Stock'}
                            </span>
                        </div>
                        {product.stockQuantity > 0 && (
                            <div className="flex items-center justify-between">
                                <span className="font-medium text-gray-700">Quantity:</span>
                                <div className="flex items-center border border-gray-200 rounded-lg">
                                    <button onClick={() => handleQuantityChange('dec')} className="p-2 hover:bg-gray-100 transition-colors" disabled={quantity <= 1}><Minus className="w-4 h-4" /></button>
                                    <span className="w-12 text-center font-medium">{quantity}</span>
                                    <button onClick={() => handleQuantityChange('inc')} className="p-2 hover:bg-gray-100 transition-colors" disabled={quantity >= product.stockQuantity}><Plus className="w-4 h-4" /></button>
                                </div>
                            </div>
                        )}
                    </div>

                    <button
                        onClick={handleAddToCart}
                        disabled={product.stockQuantity === 0}
                        className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all transform hover:-translate-y-1 ${product.stockQuantity > 0
                            ? 'bg-sorbet-500 text-white hover:bg-sorbet-600'
                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                            }`}
                    >
                        {product.stockQuantity > 0 ? (
                            <div className="flex items-center justify-center"><ShoppingCart className="w-6 h-6 mr-2" /> Add to Cart</div>
                        ) : 'Out of Stock'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
