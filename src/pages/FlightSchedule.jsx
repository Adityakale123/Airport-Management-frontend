import React, { useState, useEffect } from 'react';
import { Clock, Plane } from 'lucide-react';
import { flightsAPI } from '../services/api';
import Toast from '../components/common/Toast';

const FlightSchedule = () => {
    const [flights, setFlights] = useState([]);
    const [filter, setFilter] = useState('ALL');
    const [toast, setToast] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchFlights();
    }, []);

    const fetchFlights = async () => {
        try {
            const response = await flightsAPI.getAll();
            setFlights(response.data);
            setLoading(false);
        } catch (error) {
            setToast({ message: 'Error fetching flights', type: 'error' });
            setLoading(false);
        }
    };

    const filteredFlights = filter === 'ALL'
        ? flights
        : flights.filter(f => f.status === filter);

    const filterOptions = ['ALL', 'SCHEDULED', 'DEPARTED', 'ARRIVED', 'DELAYED', 'CANCELLED'];

    if (loading) {
        return (
            <div className="p-6 flex items-center justify-center h-full">
                <div className="text-xl text-gray-600">Loading flight schedule...</div>
            </div>
        );
    }

    return (
        <div className="p-6">
            {toast && <Toast {...toast} onClose={() => setToast(null)} />}

            <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Flight Schedule</h1>
                    <p className="text-gray-600 mt-1">Real-time flight departure and arrival information</p>
                </div>

                <div className="flex flex-wrap gap-2">
                    {filterOptions.map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilter(status)}
                            className={`px-4 py-2 rounded-lg font-medium transition-colors ${filter === status
                                    ? 'bg-blue-500 text-white shadow-md'
                                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                                }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                            <tr>
                                <th className="text-left py-4 px-6 font-semibold">Flight</th>
                                <th className="text-left py-4 px-6 font-semibold">Airline</th>
                                <th className="text-left py-4 px-6 font-semibold">Route</th>
                                <th className="text-left py-4 px-6 font-semibold">Departure</th>
                                <th className="text-left py-4 px-6 font-semibold">Arrival</th>
                                <th className="text-left py-4 px-6 font-semibold">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredFlights.map((flight, index) => (
                                <tr
                                    key={flight.id}
                                    className={`border-b hover:bg-blue-50 transition-colors ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                                        }`}
                                >
                                    <td className="py-4 px-6">
                                        <div className="flex items-center">
                                            <Plane className="text-blue-500 mr-2" size={18} />
                                            <span className="font-bold text-blue-600">{flight.flightNumber}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6 font-medium">{flight.airline}</td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center">
                                            <span className="font-semibold">{flight.origin}</span>
                                            <span className="mx-2 text-gray-400">→</span>
                                            <span className="font-semibold">{flight.destination}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center text-sm">
                                            <Clock size={16} className="mr-2 text-gray-400" />
                                            <div>
                                                <div className="font-semibold">
                                                    {new Date(flight.departureTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </div>
                                                <div className="text-gray-500 text-xs">
                                                    {new Date(flight.departureTime).toLocaleDateString()}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center text-sm">
                                            <Clock size={16} className="mr-2 text-gray-400" />
                                            <div>
                                                <div className="font-semibold">
                                                    {new Date(flight.arrivalTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </div>
                                                <div className="text-gray-500 text-xs">
                                                    {new Date(flight.arrivalTime).toLocaleDateString()}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${flight.status === 'SCHEDULED' ? 'bg-blue-100 text-blue-600' :
                                                flight.status === 'DEPARTED' ? 'bg-yellow-100 text-yellow-600' :
                                                    flight.status === 'ARRIVED' ? 'bg-green-100 text-green-600' :
                                                        flight.status === 'DELAYED' ? 'bg-orange-100 text-orange-600' :
                                                            'bg-red-100 text-red-600'
                                            }`}>
                                            {flight.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {filteredFlights.length === 0 && (
                <div className="text-center py-12 bg-white rounded-xl shadow-md mt-6">
                    <p className="text-gray-500 text-lg">No flights found for the selected filter</p>
                </div>
            )}
        </div>
    );
};

export default FlightSchedule;