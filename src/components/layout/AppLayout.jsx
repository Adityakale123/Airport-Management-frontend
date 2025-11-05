import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { useAuth } from '../../context/AuthContext';

const AppLayout = ({ children, currentPage, onNavigate }) => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const { user, logout } = useAuth();

    return (
        <div className="flex h-screen bg-gray-100">
        
            <Sidebar
                isOpen={sidebarOpen}
                toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
                currentPage={currentPage}
                onNavigate={onNavigate}
                onLogout={logout}
            />

 
            <div className="flex-1 flex flex-col overflow-hidden">
               
                <Navbar user={user} onNavigate={onNavigate} onLogout={logout} />

                <main className="flex-1 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default AppLayout;