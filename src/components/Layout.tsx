import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';

export const Layout: React.FC = () => {
    return (
        <div className="min-h-screen bg-transparent"> {/* bg managed by body */}
            <Sidebar />
            <main className="pl-72 transition-all duration-300">
                <div className="max-w-7xl mx-auto p-10">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};
