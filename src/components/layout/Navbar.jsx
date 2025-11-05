import React, { useState } from 'react';
import { Search, Bell, ChevronDown, Settings as SettingsIcon, LogOut } from 'lucide-react';

const Navbar = ({ user, onNavigate, onLogout }) => {
    const [showUserMenu, setShowUserMenu] = useState(false);

    return (
        <header className="bg-white shadow-sm">
            <div className="flex items-center justify-between px-6 py-4">
             
                <div className="flex items-center flex-1">
                    <div className="relative w-96">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search flights, passengers, bookings..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                </div>

            
                <div className="flex items-center space-x-4">
                 
                    <button className="p-2 hover:bg-gray-100 rounded-lg relative">
                        <Bell size={20} className="text-gray-600" />
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>

                    <div className="relative">
                        <button
                            onClick={() => setShowUserMenu(!showUserMenu)}
                            className="flex items-center space-x-3 p-2 hover:bg-gray-100 rounded-lg"
                        >
                            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                                {user?.name?.charAt(0) || 'U'}
                            </div>
                            <div className="text-left">
                                <p className="font-semibold text-gray-800">{user?.name || 'User'}</p>
                                <p className="text-xs text-gray-600">{user?.role || 'Role'}</p>
                            </div>
                            <ChevronDown size={16} className="text-gray-600" />
                        </button>

                        {showUserMenu && (
                            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50">
                                <button
                                    onClick={() => {
                                        onNavigate('settings');
                                        setShowUserMenu(false);
                                    }}
                                    className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center space-x-2"
                                >
                                    <SettingsIcon size={16} />
                                    <span>Settings</span>
                                </button>
                                <button
                                    onClick={() => {
                                        onLogout();
                                        setShowUserMenu(false);
                                    }}
                                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600 flex items-center space-x-2"
                                >
                                    <LogOut size={16} />
                                    <span>Logout</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;