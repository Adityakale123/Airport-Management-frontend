import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Eye } from 'lucide-react';
import { passengersAPI, flightsAPI } from '../services/api';
import Toast from '../components/common/Toast';
import Modal from '../components/common/Modal';

const PassengerManagement = () => {
    const [passengers, setPassengers] = useState([]);
    const [flights, setFlights] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [toast, setToast] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editMode, setEditMode] = useState(false);
    const [currentPassenger, setCurrentPassenger] = useState(null);

    // Form data matching backend DTO: name, email, phone, flightId
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        flightId: null
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        fetchPassengers();
        fetchFlights();
    }, []);

    const fetchPassengers = async () => {
        try {
            const response = await passengersAPI.getAll();
            setPassengers(response.data);
            setLoading(false);
        } catch (error) {
            setToast({ message: 'Error fetching passengers', type: 'error' });
            setLoading(false);
        }
    };

    const fetchFlights = async () => {
        try {
            const response = await flightsAPI.getAll();
            setFlights(response.data);
        } catch (error) {
            console.error('Error fetching flights:', error);
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name || formData.name.trim() === '') {
            newErrors.name = 'Name is required';
        }

        if (!formData.email || formData.email.trim() === '') {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }

        if (!formData.phone || formData.phone.trim() === '') {
            newErrors.phone = 'Phone is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            setToast({ message: 'Please fix the form errors', type: 'error' });
            return;
        }

        try {
            // Prepare payload exactly as backend expects
            const payload = {
                name: formData.name.trim(),
                email: formData.email.trim(),
                phone: formData.phone.trim(),
                flightId: formData.flightId ? parseInt(formData.flightId) : null
            };

            if (editMode && currentPassenger) {
                await passengersAPI.update(currentPassenger.id, payload);
                setToast({ message: 'Passenger updated successfully!', type: 'success' });
            } else {
                await passengersAPI.create(payload);
                setToast({ message: 'Passenger added successfully!', type: 'success' });
            }

            setShowModal(false);
            resetForm();
            fetchPassengers();
        } catch (error) {
            console.error('Error saving passenger:', error);

            // Handle backend validation errors
            if (error.response?.data) {
                const backendErrors = error.response.data;
                if (typeof backendErrors === 'object' && !backendErrors.message) {
                    setErrors(backendErrors);
                    setToast({ message: 'Please fix validation errors', type: 'error' });
                } else {
                    setToast({
                        message: backendErrors.message || 'Operation failed',
                        type: 'error'
                    });
                }
            } else {
                setToast({
                    message: error.response?.data?.message || 'Operation failed',
                    type: 'error'
                });
            }
        }
    };

    const handleEdit = (passenger) => {
        setCurrentPassenger(passenger);
        setFormData({
            name: passenger.name || '',
            email: passenger.email || '',
            phone: passenger.phone || '',
            flightId: passenger.flightId || null
        });
        setEditMode(true);
        setShowModal(true);
        setErrors({});
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this passenger?')) {
            return;
        }

        try {
            await passengersAPI.delete(id);
            setToast({ message: 'Passenger deleted successfully!', type: 'success' });
            fetchPassengers();
        } catch (error) {
            setToast({
                message: error.response?.data?.message || 'Failed to delete passenger',
                type: 'error'
            });
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            email: '',
            phone: '',
            flightId: null
        });
        setErrors({});
        setEditMode(false);
        setCurrentPassenger(null);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Clear error for this field
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    if (loading) {
        return (
            <div className="p-6 flex items-center justify-center h-full">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="p-6">
            {toast && <Toast {...toast} onClose={() => setToast(null)} />}

            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Passenger Management</h1>
                    <p className="text-gray-600 mt-1">View and manage passenger information</p>
                </div>
                <button
                    onClick={() => {
                        resetForm();
                        setShowModal(true);
                    }}
                    className="bg-green-500 text-white px-6 py-3 rounded-lg flex items-center hover:bg-green-600 transition-colors shadow-md"
                >
                    <Plus size={20} className="mr-2" />
                    Add Passenger
                </button>
            </div>

            {/* Passengers Table */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="text-left py-4 px-6 text-gray-600 font-semibold">ID</th>
                                <th className="text-left py-4 px-6 text-gray-600 font-semibold">Name</th>
                                <th className="text-left py-4 px-6 text-gray-600 font-semibold">Email</th>
                                <th className="text-left py-4 px-6 text-gray-600 font-semibold">Phone</th>
                                <th className="text-left py-4 px-6 text-gray-600 font-semibold">Flight ID</th>
                                <th className="text-left py-4 px-6 text-gray-600 font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {passengers.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="py-8 text-center text-gray-500">
                                        No passengers found. Add your first passenger!
                                    </td>
                                </tr>
                            ) : (
                                passengers.map((passenger) => (
                                    <tr key={passenger.id} className="border-b hover:bg-gray-50 transition-colors">
                                        <td className="py-4 px-6 text-gray-700">{passenger.id}</td>
                                        <td className="py-4 px-6 font-medium text-gray-900">{passenger.name}</td>
                                        <td className="py-4 px-6 text-gray-700">{passenger.email}</td>
                                        <td className="py-4 px-6 text-gray-700">{passenger.phone}</td>
                                        <td className="py-4 px-6 text-gray-700">{passenger.flightId || 'N/A'}</td>
                                        <td className="py-4 px-6">
                                            <div className="flex space-x-2">
                                                <button
                                                    onClick={() => handleEdit(passenger)}
                                                    className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                                                    title="Edit"
                                                >
                                                    <Edit2 size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(passenger.id)}
                                                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                    title="Delete"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

 
            <Modal
                isOpen={showModal}
                onClose={() => {
                    setShowModal(false);
                    resetForm();
                }}
                title={editMode ? 'Edit Passenger' : 'Add New Passenger'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="name"
                            required
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${errors.name ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={handleChange}
                        />
                        {errors.name && (
                            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                        )}
                    </div>

                 
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="email"
                            name="email"
                            required
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${errors.email ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="john.doe@example.com"
                            value={formData.email}
                            onChange={handleChange}
                        />
                        {errors.email && (
                            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                        )}
                    </div>

                  
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Phone <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="tel"
                            name="phone"
                            required
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${errors.phone ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="+1234567890"
                            value={formData.phone}
                            onChange={handleChange}
                        />
                        {errors.phone && (
                            <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                        )}
                    </div>

                
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Assign to Flight (Optional)
                        </label>
                        <select
                            name="flightId"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            value={formData.flightId || ''}
                            onChange={handleChange}
                        >
                            <option value="">No Flight Assigned</option>
                            {flights.map((flight) => (
                                <option key={flight.id} value={flight.id}>
                                    {flight.number} - {flight.source} to {flight.destination}
                                </option>
                            ))}
                        </select>
                    </div>

               
                    <div className="flex justify-end space-x-3 mt-6 pt-4 border-t">
                        <button
                            type="button"
                            onClick={() => {
                                setShowModal(false);
                                resetForm();
                            }}
                            className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                        >
                            {editMode ? 'Update Passenger' : 'Add Passenger'}
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default PassengerManagement;