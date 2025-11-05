import React, { useState, useEffect } from 'react';
import { Search, CheckSquare } from 'lucide-react';
import { bookingsAPI } from '../services/api';
import Toast from '../components/common/Toast';

const CheckInBoarding = () => {
    const [bookings, setBookings] = useState([]);
    const [filteredBookings, setFilteredBookings] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [toast, setToast] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBookings();
    }, []);

    useEffect(() => {
        if (!searchTerm.trim()) {
            setFilteredBookings(bookings);
        } else {
            const filtered = bookings.filter(
                (b) =>
                    b.passengerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    b.seatNo?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    b.flightNumber?.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredBookings(filtered);
        }
    }, [searchTerm, bookings]);

    const fetchBookings = async () => {
        try {
            const response = await bookingsAPI.getAll();
            setBookings(response.data);
            setFilteredBookings(response.data);
            setLoading(false);
        } catch (error) {
            setToast({ message: 'Error fetching bookings', type: 'error' });
            setLoading(false);
        }
    };

    const handleCheckIn = async (booking) => {
        try {
            await bookingsAPI.update(booking.id, {
                passengerId: booking.passengerId,
                flightId: booking.flightId,
                seatNo: booking.seatNo,
                status: 'CHECKED_IN'
            });
            setToast({ message: 'Check-in successful!', type: 'success' });
            fetchBookings();
        } catch (error) {
            setToast({
                message: error.response?.data?.message || 'Check-in failed',
                type: 'error'
            });
        }
    };

    const getStatusColor = (status) => {
        const colors = {
            CONFIRMED: 'bg-blue-100 text-blue-600',
            CHECKED_IN: 'bg-green-100 text-green-600',
            BOARDED: 'bg-purple-100 text-purple-600',
            CANCELLED: 'bg-red-100 text-red-600',
        };
        return colors[status] || 'bg-gray-100 text-gray-600';
    };

    if (loading) {
        return (
            <div className="p-6 flex items-center justify-center h-full">
                <div className="text-xl text-gray-600">Loading bookings...</div>
            </div>
        );
    }

    return (
        <div className="p-6">
            {toast && <Toast {...toast} onClose={() => setToast(null)} />}

            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Check-in & Boarding</h1>
                <p className="text-gray-600 mt-1">
                    Process passenger check-ins and manage boarding
                </p>
            </div>


            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
                <div className="relative">
                    <Search
                        className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                        size={20}
                    />
                    <input
                        type="text"
                        placeholder="Search by passenger, seat number, or flight..."
                        className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>


            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredBookings.map((booking) => (
                    <div
                        key={booking.id}
                        className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-lg font-bold text-gray-800">
                                    {`BK${String(booking.id).padStart(6, '0')}`}
                                </h3>
                                <p className="text-sm text-gray-600 mt-1">
                                    Passenger: {booking.passengerName || 'N/A'}
                                </p>
                                <p className="text-sm text-gray-600 mt-1">
                                    Flight: {booking.flightNumber || 'N/A'}
                                </p>
                                <p className="text-sm text-gray-600 mt-1">
                                    Seat: {booking.seatNo}
                                </p>
                            </div>
                            <CheckSquare className="text-green-500" size={24} />
                        </div>

                        <div className="flex justify-between text-sm mb-4">
                            <span className="text-gray-600">Status:</span>
                            <span
                                className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                                    booking.status
                                )}`}
                            >
                                {booking.status}
                            </span>
                        </div>

                        {booking.status === 'CONFIRMED' && (
                            <button
                                onClick={() => handleCheckIn(booking)}
                                className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-colors font-medium"
                            >
                                Check In Now
                            </button>
                        )}

                        {booking.status === 'CHECKED_IN' && (
                            <button className="w-full bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600 transition-colors font-medium">
                                Board Passenger
                            </button>
                        )}
                    </div>
                ))}
            </div>

            {filteredBookings.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">No bookings found</p>
                </div>
            )}
        </div>
    );
};

export default CheckInBoarding;


// import React, { useState, useEffect } from 'react';
// import { Search, CheckSquare, Clock } from 'lucide-react';
// import { bookingsAPI } from '../services/api';
// import Toast from '../components/common/Toast';

// const CheckInBoarding = () => {
//     const [bookings, setBookings] = useState([]);
//     const [filteredBookings, setFilteredBookings] = useState([]);
//     const [searchTerm, setSearchTerm] = useState('');
//     const [toast, setToast] = useState(null);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         fetchBookings();
//     }, []);

//     useEffect(() => {
//         if (searchTerm.trim() === '') {
//             setFilteredBookings(bookings);
//         } else {
//             const filtered = bookings.filter(booking =>
//                 booking.bookingReference?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                 booking.seatNumber?.toLowerCase().includes(searchTerm.toLowerCase())
//             );
//             setFilteredBookings(filtered);
//         }
//     }, [searchTerm, bookings]);

//     const fetchBookings = async () => {
//         try {
//             const response = await bookingsAPI.getAll();
//             setBookings(response.data);
//             setFilteredBookings(response.data);
//             setLoading(false);
//         } catch (error) {
//             setToast({ message: 'Error fetching bookings', type: 'error' });
//             setLoading(false);
//         }
//     };

//     const handleCheckIn = async (bookingId) => {
//         try {
//             await bookingsAPI.update(bookingId, { status: 'CHECKED_IN' });
//             setToast({ message: 'Check-in successful!', type: 'success' });
//             fetchBookings();
//         } catch (error) {
//             setToast({
//                 message: error.response?.data?.message || 'Check-in failed',
//                 type: 'error'
//             });
//         }
//     };

//     const getStatusColor = (status) => {
//         const colors = {
//             CONFIRMED: 'bg-blue-100 text-blue-600',
//             CHECKED_IN: 'bg-green-100 text-green-600',
//             BOARDED: 'bg-purple-100 text-purple-600',
//             CANCELLED: 'bg-red-100 text-red-600'
//         };
//         return colors[status] || 'bg-gray-100 text-gray-600';
//     };

//     if (loading) {
//         return (
//             <div className="p-6 flex items-center justify-center h-full">
//                 <div className="text-xl text-gray-600">Loading bookings...</div>
//             </div>
//         );
//     }

//     return (
//         <div className="p-6">
//             {toast && <Toast {...toast} onClose={() => setToast(null)} />}

//             <div className="mb-6">
//                 <h1 className="text-3xl font-bold text-gray-800">Check-in & Boarding</h1>
//                 <p className="text-gray-600 mt-1">Process passenger check-ins and manage boarding</p>
//             </div>

//             {/* Search Bar */}
//             <div className="bg-white rounded-xl shadow-md p-6 mb-6">
//                 <div className="relative">
//                     <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
//                     <input
//                         type="text"
//                         placeholder="Search by booking reference or seat number..."
//                         className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                         value={searchTerm}
//                         onChange={(e) => setSearchTerm(e.target.value)}
//                     />
//                 </div>
//             </div>

//             {/* Bookings Grid */}
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {filteredBookings.map((booking) => (
//                     <div
//                         key={booking.id}
//                         className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
//                     >
//                         <div className="flex justify-between items-start mb-4">
//                             <div>
//                                 <h3 className="text-lg font-bold text-gray-800">
//                                     {booking.bookingReference || `BK${String(booking.id).padStart(6, '0')}`}
//                                 </h3>
//                                 <p className="text-sm text-gray-600 mt-1">Seat: {booking.seatNumber}</p>
//                             </div>
//                             <CheckSquare className="text-green-500" size={24} />
//                         </div>

//                         <div className="space-y-2 mb-4">
//                             <div className="flex justify-between text-sm">
//                                 <span className="text-gray-600">Class:</span>
//                                 <span className="font-semibold">{booking.bookingClass}</span>
//                             </div>
//                             <div className="flex justify-between text-sm">
//                                 <span className="text-gray-600">Price:</span>
//                                 <span className="font-semibold">${booking.price}</span>
//                             </div>
//                             <div className="flex justify-between text-sm">
//                                 <span className="text-gray-600">Status:</span>
//                                 <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(booking.status)}`}>
//                                     {booking.status}
//                                 </span>
//                             </div>
//                         </div>

//                         {booking.status === 'CONFIRMED' && (
//                             <button
//                                 onClick={() => handleCheckIn(booking.id)}
//                                 className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-colors font-medium"
//                             >
//                                 Check In Now
//                             </button>
//                         )}

//                         {booking.status === 'CHECKED_IN' && (
//                             <button
//                                 className="w-full bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600 transition-colors font-medium"
//                             >
//                                 Board Passenger
//                             </button>
//                         )}
//                     </div>
//                 ))}
//             </div>

//             {filteredBookings.length === 0 && (
//                 <div className="text-center py-12">
//                     <p className="text-gray-500 text-lg">No bookings found</p>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default CheckInBoarding;