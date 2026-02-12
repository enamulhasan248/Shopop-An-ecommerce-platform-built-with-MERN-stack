import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/authSlice';
import { ShoppingCart, User, Menu, X, LogOut, Package, Home } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { userInfo } = useSelector((state) => state.auth);
    const { cartItems } = useSelector((state) => state.cart);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
        setIsOpen(false);
    };

    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">

                    {/* Logo */}
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center">
                            <span className="text-2xl font-bold text-sorbet-500">Shop<span className="text-lemon-500">op</span></span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className="text-gray-600 hover:text-sorbet-500 font-medium transition-colors">Home</Link>
                        <Link to="/products" className="text-gray-600 hover:text-sorbet-500 font-medium transition-colors">Products</Link>

                        {userInfo && userInfo.role === 'Customer' && (
                            <Link to="/cart" className="relative text-gray-600 hover:text-sorbet-500 transition-colors">
                                <ShoppingCart className="w-6 h-6" />
                                {cartCount > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-lemon-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                        {cartCount}
                                    </span>
                                )}
                            </Link>
                        )}

                        {userInfo ? (
                            <div className="relative group">
                                <button className="flex items-center space-x-2 text-gray-600 hover:text-sorbet-500 focus:outline-none">
                                    <img
                                        src={userInfo.profileImage || "https://ui-avatars.com/api/?name=" + userInfo.name}
                                        alt="Profile"
                                        className="w-8 h-8 rounded-full border border-gray-200"
                                    />
                                    <span>{userInfo.name.split(' ')[0]}</span>
                                </button>
                                {/* Dropdown */}
                                <div className="absolute right-0 w-48 bg-white rounded-md shadow-lg py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right">
                                    <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-sorbet-50 hover:text-sorbet-600">Profile</Link>
                                    <Link to="/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-sorbet-50 hover:text-sorbet-600">Orders</Link>
                                    {userInfo.role === 'Admin' && (
                                        <Link to="/admin/dashboard" className="block px-4 py-2 text-sm text-gray-700 hover:bg-sorbet-50 hover:text-sorbet-600">Admin Dashboard</Link>
                                    )}
                                    <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center">
                                        <LogOut className="w-4 h-4 mr-2" /> Logout
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="space-x-4">
                                <Link to="/login" className="text-gray-600 hover:text-sorbet-500 font-medium">Login</Link>
                                <Link to="/register" className="bg-sorbet-500 text-white px-4 py-2 rounded-lg hover:bg-sorbet-600 transition-colors shadow-sm font-medium">
                                    Register
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        {userInfo && userInfo.role === 'Customer' && (
                            <Link to="/cart" className="mr-4 relative text-gray-600">
                                <ShoppingCart className="w-6 h-6" />
                                {cartCount > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-lemon-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                        {cartCount}
                                    </span>
                                )}
                            </Link>
                        )}
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-gray-900 focus:outline-none">
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-sorbet-500 hover:bg-gray-50" onClick={() => setIsOpen(false)}>Home</Link>
                        <Link to="/products" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-sorbet-500 hover:bg-gray-50" onClick={() => setIsOpen(false)}>Products</Link>

                        {userInfo ? (
                            <>
                                <Link to="/profile" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-sorbet-500 hover:bg-gray-50" onClick={() => setIsOpen(false)}>Profile</Link>
                                <Link to="/orders" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-sorbet-500 hover:bg-gray-50" onClick={() => setIsOpen(false)}>My Orders</Link>
                                {userInfo.role === 'Admin' && (
                                    <Link to="/admin/dashboard" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-sorbet-500 hover:bg-gray-50" onClick={() => setIsOpen(false)}>Admin Dashboard</Link>
                                )}
                                <button onClick={handleLogout} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50">Logout</button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-sorbet-500 hover:bg-gray-50" onClick={() => setIsOpen(false)}>Login</Link>
                                <Link to="/register" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-sorbet-500 hover:bg-gray-50" onClick={() => setIsOpen(false)}>Register</Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
