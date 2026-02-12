import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const MainLayout = () => {
    return (
        <div className="flex flex-col min-h-screen bg-sorbet-50 font-sans text-gray-800">
            <Navbar />
            <main className="flex-grow container mx-auto px-4 py-8 max-w-7xl">
                <Outlet />
            </main>
            <Footer />
            <ToastContainer position="bottom-right" autoClose={3000} />
        </div>
    );
};

export default MainLayout;
