import React from 'react';
import {
    Home, Plane, Users, UserCog, Building,
    Ticket, CheckSquare, Calendar, Settings,
    LogOut, Menu
} from 'lucide-react';

const Sidebar = ({ isOpen, toggleSidebar, currentPage, onNavigate, onLogout }) => {
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: Home },
        { id: 'flights', label: 'Flights', icon: Plane },
        { id: 'passengers', label: 'Passengers', icon: Users },
        { id: 'staff', label: 'Staff', icon: UserCog },
        { id: 'terminals', label: 'Terminals', icon: Building },
        { id: 'booking', label: 'Booking', icon: Ticket },
        { id: 'checkin', label: 'Check-in', icon: CheckSquare },
        { id: 'schedule', label: 'Schedule', icon: Calendar },
        { id: 'settings', label: 'Settings', icon: Settings },
    ];

    return (
        <div className={`${isOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-blue-900 to-blue-700 text-white transition-all duration-300 flex flex-col`}>
          
            <div className="p-4 flex items-center justify-between">
                {isOpen && (
                    <div className="flex items-center space-x-3">
                        <div className="bg-white p-2 rounded-lg">
                            <Plane className="text-blue-600" size={24} />
                        </div>
                        <span className="font-bold text-lg">AirportMS</span>
                    </div>
                )}
                <button
                    onClick={toggleSidebar}
                    className="p-2 hover:bg-blue-800 rounded-lg transition-colors"
                >
                    <Menu size={20} />
                </button>
            </div>

            <nav className="flex-1 px-2 py-4 space-y-1">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    return (
                        <button
                            key={item.id}
                            onClick={() => onNavigate(item.id)}
                            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${currentPage === item.id
                                ? 'bg-blue-800 text-white'
                                : 'text-blue-100 hover:bg-blue-800'
                                }`}
                        >
                            <Icon size={20} />
                            {isOpen && <span>{item.label}</span>}
                        </button>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-blue-800">
                <button
                    onClick={onLogout}
                    className="w-full flex items-center space-x-3 px-4 py-3 text-blue-100 hover:bg-blue-800 rounded-lg transition-colors"
                >
                    <LogOut size={20} />
                    {isOpen && <span>Logout</span>}
                </button>
            </div>
        </div>
    );
};

export default Sidebar;