import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Users, ShoppingBag, DollarSign, AlertTriangle } from 'lucide-react';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalOrders: 0,
        totalSales: 0,
        lowStockProducts: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/users/stats');
                setStats(response.data);
            } catch (error) {
                console.error('Error fetching admin stats');
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const StatCard = ({ title, value, icon: Icon, color }) => (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
            <div className={`p-4 rounded-full ${color} bg-opacity-10 mr-4`}>
                <Icon className={`w-8 h-8 ${color.replace('bg-', 'text-')}`} />
            </div>
            <div>
                <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wider">{title}</h3>
                <p className="text-2xl font-bold text-gray-800">{value}</p>
            </div>
        </div>
    );

    if (loading) return <div className="p-8 text-center">Loading dashboard...</div>;

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Total Users" value={stats.totalUsers} icon={Users} color="text-blue-600 bg-blue-600" />
                <StatCard title="Total Orders" value={stats.totalOrders} icon={ShoppingBag} color="text-purple-600 bg-purple-600" />
                <StatCard title="Total Sales" value={`$${stats.totalSales.toFixed(2)}`} icon={DollarSign} color="text-green-600 bg-green-600" />
                <StatCard title="Low Stock Items" value={stats.lowStockProducts} icon={AlertTriangle} color="text-red-500 bg-red-500" />
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h2>
                <p className="text-gray-500">
                    Platform performance metrics and recent transaction logs will appear here.
                </p>
                {/* Placeholder for chart or recent orders list */}
                <div className="h-64 bg-gray-50 rounded-lg mt-4 flex items-center justify-center text-gray-400">
                    Chart Placeholder
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
