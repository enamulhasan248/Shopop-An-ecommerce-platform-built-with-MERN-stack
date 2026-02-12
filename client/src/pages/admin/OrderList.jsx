import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Package, Truck, CheckCircle, XCircle, ChevronDown } from 'lucide-react';
import { toast } from 'react-toastify';

const OrderList = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await api.get('/orders/all');
            setOrders(response.data);
        } catch (error) {
            toast.error('Failed to fetch orders');
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await api.put(`/orders/${id}/status`, { status });
            toast.success(`Order marked as ${status}`);
            fetchOrders();
        } catch (error) {
            toast.error('Failed to update status');
        }
    };

    if (loading) return <div>Loading orders...</div>;

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Manage Orders</h1>

            <div className="space-y-4">
                {orders.map((order) => (
                    <div key={order._id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">

                        <div className="flex-1">
                            <div className="flex items-center gap-4 mb-2">
                                <span className="font-mono text-gray-500 text-sm">#{order._id}</span>
                                <span className="text-gray-400 text-sm">•</span>
                                <span className="text-sm text-gray-600">{new Date(order.createdAt).toLocaleString()}</span>
                            </div>

                            <div className="flex items-center gap-3 mb-4">
                                <div className="font-bold text-gray-900 text-lg">${order.totalPrice.toFixed(2)}</div>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${order.status === 'Delivered' ? 'bg-green-50 text-green-600 border-green-200' :
                                    order.status === 'Cancelled' ? 'bg-red-50 text-red-600 border-red-200' :
                                        order.status === 'Shipped' ? 'bg-blue-50 text-blue-600 border-blue-200' :
                                            'bg-yellow-50 text-yellow-600 border-yellow-200'
                                    }`}>
                                    {order.status}
                                </span>
                            </div>

                            <div className="text-sm text-gray-600">
                                <span className="font-bold">{order.userId?.name || 'Unknown User'}</span>
                                <span className="mx-2">|</span>
                                <span>{order.items.length} items</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <select
                                value={order.status}
                                onChange={(e) => updateStatus(order._id, e.target.value)}
                                className="p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-sorbet-300 outline-none cursor-pointer"
                                disabled={order.status === 'Delivered' || order.status === 'Cancelled'}
                            >
                                <option value="Pending">Pending</option>
                                <option value="Shipped">Shipped</option>
                                <option value="Delivered">Delivered</option>
                                <option value="Cancelled">Cancelled</option>
                            </select>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    );
};

export default OrderList;
