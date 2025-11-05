import React, { useState, useEffect } from 'react';
import { Ticket } from 'lucide-react';
import { bookingsAPI, flightsAPI, passengersAPI } from '../services/api';
import Toast from '../components/common/Toast';

const TicketBooking = () => {
    const [flights, setFlights] = useState([]);
    const [passengers, setPassengers] = useState([]);
    const [toast, setToast] = useState(null);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        flightId: '',
        passengerId: '',
        seatNo: ''
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [flightsRes, passengersRes] = await Promise.all([
                flightsAPI.getAll(),
                passengersAPI.getAll()
            ]);
            setFlights(flightsRes.data);
            setPassengers(passengersRes.data);
            setLoading(false);
        } catch (error) {
            setToast({ message: 'Error loading data', type: 'error' });
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.flightId || !formData.passengerId || !formData.seatNo) {
            setToast({ message: 'Please fill all required fields', type: 'error' });
            return;
        }

        try {
            await bookingsAPI.create(formData);
            setToast({ message: 'Booking created successfully!', type: 'success' });
            setFormData({ flightId: '', passengerId: '', seatNo: '' });
        } catch (error) {
            setToast({
                message: error.response?.data?.message || 'Booking failed',
                type: 'error'
            });
        }
    };

    if (loading) {
        return (
            <div className="p-6 flex items-center justify-center h-full">
                <div className="text-xl text-gray-600">Loading booking data...</div>
            </div>
        );
    }

    return (
        <div className="p-6">
            {toast && <Toast {...toast} onClose={() => setToast(null)} />}

            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Ticket Booking</h1>
                <p className="text-gray-600 mt-1">Create new flight bookings for passengers</p>
            </div>

            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-xl shadow-md p-8">
                    <div className="flex items-center justify-center mb-6">
                        <div className="bg-blue-100 p-4 rounded-full">
                            <Ticket className="text-blue-600" size={32} />
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Select Flight *</label>
                                <select
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    value={formData.flightId}
                                    onChange={(e) => setFormData({ ...formData, flightId: e.target.value })}
                                >
                                    <option value="">Choose a flight</option>
                                    {flights.map((flight) => (
                                        <option key={flight.id} value={flight.id}>
                                            {flight.flightNumber} - {flight.origin} to {flight.destination} ({new Date(flight.departureTime).toLocaleDateString()})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Select Passenger *</label>
                                <select
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    value={formData.passengerId}
                                    onChange={(e) => setFormData({ ...formData, passengerId: e.target.value })}
                                >
                                    <option value="">Choose a passenger</option>
                                   {passengers.map((p) => (
                                     <option key={p.id} value={p.id}>
                                         {p.name}
                                         </option>
                                        ))
                                    }


                                </select>
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Seat Number *</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="12A"
                                    value={formData.seatNo}
                                    onChange={(e) => setFormData({ ...formData, seatNo: e.target.value })}
                                />
                            </div>

                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors shadow-md"
                        >
                            Create Booking
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default TicketBooking;



// import React, { useState, useEffect } from 'react';
// import { Ticket } from 'lucide-react';
// import { bookingsAPI, flightsAPI, passengersAPI } from '../services/api';
// import Toast from '../components/common/Toast';

// const TicketBooking = () => {
//     const [flights, setFlights] = useState([]);
//     const [passengers, setPassengers] = useState([]);
//     const [toast, setToast] = useState(null);
//     const [loading, setLoading] = useState(true);
//     const [formData, setFormData] = useState({
//         flightId: '',
//         passengerId: '',
//         seatNumber: '',
//         bookingClass: 'ECONOMY',
//         price: ''
//     });

//     useEffect(() => {
//         fetchData();
//     }, []);

//     const fetchData = async () => {
//         try {
//             const [flightsRes, passengersRes] = await Promise.all([
//                 flightsAPI.getAll(),
//                 passengersAPI.getAll()
//             ]);
//             setFlights(flightsRes.data);
//             setPassengers(passengersRes.data);
//             setLoading(false);
//         } catch (error) {
//             setToast({ message: 'Error loading data', type: 'error' });
//             setLoading(false);
//         }
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         try {
//             await bookingsAPI.create(formData);
//             setToast({ message: 'Booking created successfully!', type: 'success' });
//             setFormData({
//                 flightId: '',
//                 passengerId: '',
//                 seatNumber: '',
//                 bookingClass: 'ECONOMY',
//                 price: ''
//             });
//         } catch (error) {
//             setToast({
//                 message: error.response?.data?.message || 'Booking failed',
//                 type: 'error'
//             });
//         }
//     };

//     if (loading) {
//         return (
//             <div className="p-6 flex items-center justify-center h-full">
//                 <div className="text-xl text-gray-600">Loading booking data...</div>
//             </div>
//         );
//     }

//     return (
//         <div className="p-6">
//             {toast && <Toast {...toast} onClose={() => setToast(null)} />}

//             <div className="mb-6">
//                 <h1 className="text-3xl font-bold text-gray-800">Ticket Booking</h1>
//                 <p className="text-gray-600 mt-1">Create new flight bookings for passengers</p>
//             </div>

//             <div className="max-w-4xl mx-auto">
//                 <div className="bg-white rounded-xl shadow-md p-8">
//                     <div className="flex items-center justify-center mb-6">
//                         <div className="bg-blue-100 p-4 rounded-full">
//                             <Ticket className="text-blue-600" size={32} />
//                         </div>
//                     </div>

//                     <form onSubmit={handleSubmit} className="space-y-6">
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                           
//                             <div className="md:col-span-2">
//                                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                                     Select Flight *
//                                 </label>
//                                 <select
//                                     required
//                                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                                     value={formData.flightId}
//                                     onChange={(e) => setFormData({ ...formData, flightId: e.target.value })}
//                                 >
//                                     <option value="">Choose a flight</option>
//                                     {flights.map((flight) => (
//                                         <option key={flight.id} value={flight.id}>
//                                             {flight.flightNumber} - {flight.origin} to {flight.destination} ({new Date(flight.departureTime).toLocaleDateString()})
//                                         </option>
//                                     ))}
//                                 </select>
//                             </div>

//                             <div className="md:col-span-2">
//                                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                                     Select Passenger *
//                                 </label>
//                                 <select
//                                     required
//                                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                                     value={formData.passengerId}
//                                     onChange={(e) => setFormData({ ...formData, passengerId: e.target.value })}
//                                 >
//                                     <option value="">Choose a passenger</option>
//                                     {passengers.map((passenger) => (
//                                         <option key={passenger.id} value={passenger.id}>
//                                             {passenger.firstName} {passenger.lastName} - {passenger.passportNumber}
//                                         </option>
//                                     ))}
//                                 </select>
//                             </div>

//                             <div>
//                                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                                     Seat Number *
//                                 </label>
//                                 <input
//                                     type="text"
//                                     required
//                                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                                     placeholder="12A"
//                                     value={formData.seatNumber}
//                                     onChange={(e) => setFormData({ ...formData, seatNumber: e.target.value })}
//                                 />
//                             </div>

//                             {/* Booking Class */}
//                             <div>
//                                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                                     Booking Class *
//                                 </label>
//                                 <select
//                                     required
//                                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                                     value={formData.bookingClass}
//                                     onChange={(e) => setFormData({ ...formData, bookingClass: e.target.value })}
//                                 >
//                                     <option value="ECONOMY">Economy</option>
//                                     <option value="BUSINESS">Business</option>
//                                     <option value="FIRST_CLASS">First Class</option>
//                                 </select>
//                             </div>

//                             {/* Price */}
//                             <div className="md:col-span-2">
//                                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                                     Price (USD) *
//                                 </label>
//                                 <input
//                                     type="number"
//                                     required
//                                     step="0.01"
//                                     min="0"
//                                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                                     placeholder="299.99"
//                                     value={formData.price}
//                                     onChange={(e) => setFormData({ ...formData, price: e.target.value })}
//                                 />
//                             </div>
//                         </div>

//                         {/* Submit Button */}
//                         <div className="pt-4">
//                             <button
//                                 type="submit"
//                                 className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors shadow-md"
//                             >
//                                 Create Booking
//                             </button>
//                         </div>
//                     </form>
//                 </div>

//                 {/* Booking Tips */}
//                 <div className="mt-6 bg-blue-50 rounded-xl p-6">
//                     <h3 className="font-semibold text-blue-900 mb-2">Booking Tips</h3>
//                     <ul className="space-y-2 text-sm text-blue-800">
//                         <li>• Ensure the flight has available seats before booking</li>
//                         <li>• Verify passenger passport information is up to date</li>
//                         <li>• Double-check seat number format (e.g., 12A, 15C)</li>
//                         <li>• Price varies based on booking class and destination</li>
//                     </ul>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default TicketBooking;