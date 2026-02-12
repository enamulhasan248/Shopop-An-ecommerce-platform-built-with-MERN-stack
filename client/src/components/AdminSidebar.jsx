import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../features/authSlice';
import { LayoutDashboard, Package, ShoppingBag, Users, LogOut, Home, Settings } from 'lucide-react';

const AdminSidebar = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    const navItems = [
        { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/admin/products', label: 'Products', icon: Package },
        { path: '/admin/orders', label: 'Orders', icon: ShoppingBag },
        { path: '/admin/users', label: 'Users', icon: Users },
    ];

    return (
        <div className="w-64 bg-slate-900 text-white min-h-screen fixed left-0 top-0 flex flex-col">
            {/* Brand */}
            <div className="h-16 flex items-center justify-center border-b border-slate-800">
                <span className="text-xl font-bold flex items-center">
                    <Settings className="w-6 h-6 mr-2 text-blue-400" />
                    Admin Panel
                </span>
            </div>

            {/* Nav */}
            <nav className="flex-1 py-6 px-4 space-y-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `
              flex items-center px-4 py-3 rounded-lg transition-colors
              ${isActive ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
            `}
                    >
                        <item.icon className="w-5 h-5 mr-3" />
                        <span className="font-medium">{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            {/* Footer Actions */}
            <div className="p-4 border-t border-slate-800 space-y-2">
                <NavLink
                    to="/"
                    className="flex items-center px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                >
                    <Home className="w-5 h-5 mr-3" />
                    <span>Front Store</span>
                </NavLink>
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center px-4 py-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                >
                    <LogOut className="w-5 h-5 mr-3" />
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
};

export default AdminSidebar;
