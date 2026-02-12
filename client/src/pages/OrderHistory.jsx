import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Package, Truck, CheckCircle, XCircle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const OrderHistory = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await api.get('/orders');
                setOrders(response.data);
            } catch (error) {
                console.error('Error fetching orders');
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Pending': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
            case 'Shipped': return 'text-blue-600 bg-blue-50 border-blue-200';
            case 'Delivered': return 'text-green-600 bg-green-50 border-green-200';
            case 'Cancelled': return 'text-red-600 bg-red-50 border-red-200';
            default: return 'text-gray-600 bg-gray-50';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Pending': return <Clock className="w-4 h-4 mr-1" />;
            case 'Shipped': return <Truck className="w-4 h-4 mr-1" />;
            case 'Delivered': return <CheckCircle className="w-4 h-4 mr-1" />;
            case 'Cancelled': return <XCircle className="w-4 h-4 mr-1" />;
            default: return null;
        }
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Loading orders...</div>;

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-8">My Orders</h1>

            {orders.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
                    <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 mb-6">You haven't placed any orders yet.</p>
                    <Link to="/products" className="text-sorbet-500 hover:text-sorbet-600 font-bold hover:underline">Start Shopping</Link>
                </div>
            ) : (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <div key={order._id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="bg-gray-50 p-4 border-b border-gray-100 flex flex-wrap justify-between items-center text-sm text-gray-600">
                                <div className="flex gap-6">
                                    <div>
                                        <span className="block text-xs uppercase text-gray-400 font-bold">Order ID</span>
                                        <span className="font-mono text-gray-800">#{order._id.slice(-6)}</span>
                                    </div>
                                    <div>
                                        <span className="block text-xs uppercase text-gray-400 font-bold">Date</span>
                                        <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                                    </div>
                                    <div>
                                        <span className="block text-xs uppercase text-gray-400 font-bold">Total</span>
                                        <span className="font-bold text-gray-800">${order.totalPrice.toFixed(2)}</span>
                                    </div>
                                </div>
                                <div className={`flex items-center px-3 py-1 rounded-full border text-xs font-bold ${getStatusColor(order.status)} mt-2 sm:mt-0`}>
                                    {getStatusIcon(order.status)}
                                    {order.status}
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="space-y-4">
                                    {order.items.map((item, idx) => (
                                        <div key={idx} className="flex items-center gap-4">
                                            <div className="w-16 h-16 bg-gray-100 rounded-lg flex-shrink-0 flex items-center justify-center text-gray-400">
                                                <Package className="w-8 h-8 opacity-50" />
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="font-bold text-gray-800">{item.title}</h4>
                                                <p className="text-sm text-gray-500">Qty: {item.quantity} x ${item.price.toFixed(2)}</p>
                                            </div>
                                            <div className="font-bold text-gray-800">
                                                ${(item.quantity * item.price).toFixed(2)}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default OrderHistory;
