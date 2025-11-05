
import React, { useState, useEffect } from 'react';
import { Plane, Users, UserCog, Clock } from 'lucide-react';
import { flightsAPI, passengersAPI } from '../services/api';
import Toast from '../components/common/Toast';

const Dashboard = () => {
    const [stats, setStats] = useState({
        flights: 0,
        passengers: 0,
        revenue: 0,
        staff: 0
    });
    const [recentFlights, setRecentFlights] = useState([]);
    const [toast, setToast] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const [flightsRes, passengersRes] = await Promise.all([
                flightsAPI.getAll(),
                passengersAPI.getAll()
            ]);

            setStats({
                flights: flightsRes.data.length,
                passengers: passengersRes.data.length,
                revenue: Math.floor(Math.random() * 1000000) + 500000,
                staff: 100
            });

            setRecentFlights(flightsRes.data.slice(0, 5));
            setLoading(false);
        } catch (error) {
            setToast({ message: 'Error loading dashboard data', type: 'error' });
            setLoading(false);
        }
    };

 
    const statCards = [
        {
            title: 'Total Flights',
            value: stats.flights,
            icon: Plane,
            color: 'bg-blue-500',
        },
        {
            title: 'Total Passengers',
            value: stats.passengers,
            icon: Users,
            color: 'bg-green-500',
        },
        {
            title: 'Revenue',
            value: `₹${stats.revenue.toLocaleString()}`,
            icon: () => <span className="text-white text-xl font-bold">₹</span>,
            color: 'bg-purple-500',
        },
        {
            title: 'Staff Members',
            value: stats.staff,
            icon: UserCog,
            color: 'bg-orange-500',
        }
    ];

    if (loading) {
        return (
            <div className="p-6 flex items-center justify-center h-full">
                <div className="text-xl text-gray-600">Loading dashboard...</div>
            </div>
        );
    }

    return (
        <div className="p-6">
            {toast && <Toast {...toast} onClose={() => setToast(null)} />}

            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Dashboard Overview</h1>
                <p className="text-gray-600 mt-1">Welcome back! Here's what's happening today.</p>
            </div>

            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {statCards.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <div
                            key={index}
                            className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className={`${stat.color} p-3 rounded-lg flex items-center justify-center`}>
                                    <Icon className="text-white" size={24} />
                                </div>
                            </div>
                            <h3 className="text-gray-600 text-sm font-medium">{stat.title}</h3>
                            <p className="text-3xl font-bold text-gray-800 mt-1">{stat.value}</p>
                        </div>
                    );
                })}
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Flights</h2>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b">
                                <th className="text-left py-3 px-4 text-gray-600 font-semibold">Flight No</th>
                                <th className="text-left py-3 px-4 text-gray-600 font-semibold">Airline</th>
                                <th className="text-left py-3 px-4 text-gray-600 font-semibold">Origin</th>
                                <th className="text-left py-3 px-4 text-gray-600 font-semibold">Destination</th>
                                <th className="text-left py-3 px-4 text-gray-600 font-semibold">Departure</th>
                                <th className="text-left py-3 px-4 text-gray-600 font-semibold">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentFlights.map((flight) => (
                                <tr key={flight.id} className="border-b hover:bg-gray-50">
                                    <td className="py-3 px-4 font-medium text-blue-600">{flight.flightNumber}</td>
                                    <td className="py-3 px-4">{flight.airline}</td>
                                    <td className="py-3 px-4">{flight.origin}</td>
                                    <td className="py-3 px-4">{flight.destination}</td>
                                    <td className="py-3 px-4">
                                        <div className="flex items-center">
                                            <Clock size={16} className="mr-2 text-gray-400" />
                                            {new Date(flight.departureTime).toLocaleString()}
                                        </div>
                                    </td>
                                    <td className="py-3 px-4">
                                        <span
                                            className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                                flight.status === 'SCHEDULED'
                                                    ? 'bg-blue-100 text-blue-600'
                                                    : flight.status === 'DEPARTED'
                                                    ? 'bg-green-100 text-green-600'
                                                    : flight.status === 'ARRIVED'
                                                    ? 'bg-purple-100 text-purple-600'
                                                    : 'bg-red-100 text-red-600'
                                            }`}
                                        >
                                            {flight.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
