import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { flightsAPI } from '../services/api';
import Toast from '../components/common/Toast';
import Modal from '../components/common/Modal';

const FlightsManagement = () => {
    const [flights, setFlights] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editingFlight, setEditingFlight] = useState(null);
    const [toast, setToast] = useState(null);
    const [loading, setLoading] = useState(true);

    const [formData, setFormData] = useState({
        number: '',
        source: '',
        destination: '',
        time: '',
        status: 'SCHEDULED'
    });

    const [errors, setErrors] = useState({});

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

    const validateForm = () => {
        const newErrors = {};

        if (!formData.number || formData.number.trim() === '') {
            newErrors.number = 'Flight number is required';
        }

        if (!formData.source || formData.source.trim() === '') {
            newErrors.source = 'Source is required';
        }

        if (!formData.destination || formData.destination.trim() === '') {
            newErrors.destination = 'Destination is required';
        }

        if (!formData.time) {
            newErrors.time = 'Time is required';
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
            const payload = {
                number: formData.number.trim(),
                source: formData.source.trim(),
                destination: formData.destination.trim(),
                time: formData.time,
                status: formData.status
            };

            if (editingFlight) {
                await flightsAPI.update(editingFlight.id, payload);
                setToast({ message: 'Flight updated successfully!', type: 'success' });
            } else {
                await flightsAPI.create(payload);
                setToast({ message: 'Flight created successfully!', type: 'success' });
            }

            setShowModal(false);
            resetForm();
            fetchFlights();
        } catch (error) {
            console.error('Error saving flight:', error);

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
            }
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this flight?')) {
            try {
                await flightsAPI.delete(id);
                setToast({ message: 'Flight deleted successfully!', type: 'success' });
                fetchFlights();
            } catch (error) {
                setToast({ message: 'Delete failed', type: 'error' });
            }
        }
    };

    const handleEdit = (flight) => {
        setEditingFlight(flight);
        setFormData({
            number: flight.number || '',
            source: flight.source || '',
            destination: flight.destination || '',
            time: flight.time ? flight.time.slice(0, 16) : '',
            status: flight.status || 'SCHEDULED'
        });
        setShowModal(true);
        setErrors({});
    };

    const resetForm = () => {
        setFormData({
            number: '',
            source: '',
            destination: '',
            time: '',
            status: 'SCHEDULED'
        });
        setEditingFlight(null);
        setErrors({});
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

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
                    <h1 className="text-3xl font-bold text-gray-800">Flights Management</h1>
                    <p className="text-gray-600 mt-1">Manage all flight schedules and information</p>
                </div>
                <button
                    onClick={() => {
                        resetForm();
                        setShowModal(true);
                    }}
                    className="bg-blue-500 text-white px-6 py-3 rounded-lg flex items-center hover:bg-blue-600 transition-colors shadow-md"
                >
                    <Plus size={20} className="mr-2" />
                    Add Flight
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="text-left py-4 px-6 text-gray-600 font-semibold">ID</th>
                                <th className="text-left py-4 px-6 text-gray-600 font-semibold">Flight No</th>
                                <th className="text-left py-4 px-6 text-gray-600 font-semibold">Route</th>
                                <th className="text-left py-4 px-6 text-gray-600 font-semibold">Time</th>
                                <th className="text-left py-4 px-6 text-gray-600 font-semibold">Status</th>
                                <th className="text-left py-4 px-6 text-gray-600 font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {flights.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="py-8 text-center text-gray-500">
                                        No flights found. Add your first flight!
                                    </td>
                                </tr>
                            ) : (
                                flights.map((flight) => (
                                    <tr key={flight.id} className="border-b hover:bg-gray-50 transition-colors">
                                        <td className="py-4 px-6 text-gray-700">{flight.id}</td>
                                        <td className="py-4 px-6 font-medium text-blue-600">{flight.number}</td>
                                        <td className="py-4 px-6">{flight.source} → {flight.destination}</td>
                                        <td className="py-4 px-6">{new Date(flight.time).toLocaleString()}</td>
                                        <td className="py-4 px-6">
                                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${flight.status === 'SCHEDULED' ? 'bg-blue-100 text-blue-600' :
                                                    flight.status === 'BOARDING' ? 'bg-purple-100 text-purple-600' :
                                                        flight.status === 'DEPARTED' ? 'bg-yellow-100 text-yellow-600' :
                                                            flight.status === 'ARRIVED' ? 'bg-green-100 text-green-600' :
                                                                flight.status === 'DELAYED' ? 'bg-orange-100 text-orange-600' :
                                                                    'bg-red-100 text-red-600'
                                                }`}>
                                                {flight.status}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6">
                                            <div className="flex space-x-2">
                                                <button
                                                    onClick={() => handleEdit(flight)}
                                                    className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                                                    title="Edit"
                                                >
                                                    <Edit size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(flight.id)}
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

            {/* Add/Edit Modal */}
            <Modal
                isOpen={showModal}
                onClose={() => {
                    setShowModal(false);
                    resetForm();
                }}
                title={editingFlight ? 'Edit Flight' : 'Add New Flight'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Flight Number <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="number"
                            required
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.number ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="AI101"
                            value={formData.number}
                            onChange={handleChange}
                        />
                        {errors.number && (
                            <p className="text-red-500 text-sm mt-1">{errors.number}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Source <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="source"
                            required
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.source ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="New Delhi"
                            value={formData.source}
                            onChange={handleChange}
                        />
                        {errors.source && (
                            <p className="text-red-500 text-sm mt-1">{errors.source}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Destination <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="destination"
                            required
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.destination ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="Mumbai"
                            value={formData.destination}
                            onChange={handleChange}
                        />
                        {errors.destination && (
                            <p className="text-red-500 text-sm mt-1">{errors.destination}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Departure Time <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="datetime-local"
                            name="time"
                            required
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.time ? 'border-red-500' : 'border-gray-300'
                                }`}
                            value={formData.time}
                            onChange={handleChange}
                        />
                        {errors.time && (
                            <p className="text-red-500 text-sm mt-1">{errors.time}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Status
                        </label>
                        <select
                            name="status"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            value={formData.status}
                            onChange={handleChange}
                        >
                            <option value="SCHEDULED">Scheduled</option>
                            <option value="BOARDING">Boarding</option>
                            <option value="DEPARTED">Departed</option>
                            <option value="ARRIVED">Arrived</option>
                            <option value="CANCELLED">Cancelled</option>
                            <option value="DELAYED">Delayed</option>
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
                            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                        >
                            {editingFlight ? 'Update Flight' : 'Create Flight'}
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default FlightsManagement;