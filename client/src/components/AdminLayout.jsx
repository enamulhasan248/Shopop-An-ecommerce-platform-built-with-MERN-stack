import React from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AdminLayout = () => {
    return (
        <div className="flex min-h-screen bg-gray-100 font-sans text-gray-800">
            <AdminSidebar />
            <main className="flex-grow ml-64 p-8 overflow-y-auto">
                <Outlet />
            </main>
            <ToastContainer position="bottom-right" autoClose={3000} />
        </div>
    );
};

export default AdminLayout;
