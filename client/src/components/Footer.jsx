import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 mt-auto">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <span className="text-2xl font-bold text-sorbet-500">Shop<span className="text-lemon-500">op</span></span>
                        <p className="mt-4 text-gray-500 text-sm">
                            Your one-stop shop for everything sweet and stylish. Premium quality, best prices.
                        </p>
                        <div className="flex space-x-4 mt-6">
                            <a href="#" className="text-gray-400 hover:text-sorbet-500"><Facebook className="w-5 h-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-sorbet-500"><Twitter className="w-5 h-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-sorbet-500"><Instagram className="w-5 h-5" /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-800 tracking-wider uppercase mb-4">Shop</h3>
                        <ul className="space-y-3">
                            <li><Link to="/products" className="text-gray-500 hover:text-sorbet-500">All Products</Link></li>
                            <li><Link to="/products?category=Electronics" className="text-gray-500 hover:text-sorbet-500">Electronics</Link></li>
                            <li><Link to="/products?category=Clothing" className="text-gray-500 hover:text-sorbet-500">Clothing</Link></li>
                            <li><Link to="/products?featured=true" className="text-gray-500 hover:text-sorbet-500">Featured</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-800 tracking-wider uppercase mb-4">Support</h3>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-gray-500 hover:text-sorbet-500">FAQ</a></li>
                            <li><a href="#" className="text-gray-500 hover:text-sorbet-500">Shipping & Returns</a></li>
                            <li><a href="#" className="text-gray-500 hover:text-sorbet-500">Privacy Policy</a></li>
                            <li><a href="#" className="text-gray-500 hover:text-sorbet-500">Terms of Service</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-800 tracking-wider uppercase mb-4">Contact Us</h3>
                        <ul className="space-y-3">
                            <li className="flex items-start">
                                <MapPin className="w-5 h-5 text-sorbet-500 mr-2 flex-shrink-0" />
                                <span className="text-gray-500">123 Sorbet Lane, Sweet City, SC 12345</span>
                            </li>
                            <li className="flex items-center">
                                <Phone className="w-5 h-5 text-sorbet-500 mr-2 flex-shrink-0" />
                                <span className="text-gray-500">+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center">
                                <Mail className="w-5 h-5 text-sorbet-500 mr-2 flex-shrink-0" />
                                <span className="text-gray-500">support@shopop.com</span>
                            </li>
                        </ul>
                    </div>

                </div>
                <div className="mt-12 border-t border-gray-100 pt-8 text-center text-gray-400 text-sm">
                    &copy; {new Date().getFullYear()} Shopop. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
