import React, { useState, useEffect } from 'react';
import { Plus, Building, Edit2, Trash2 } from 'lucide-react';
import { terminalsAPI } from '../services/api';
import Toast from '../components/common/Toast';
import Modal from '../components/common/Modal';

const TerminalsManagement = () => {
    const [terminals, setTerminals] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [toast, setToast] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editMode, setEditMode] = useState(false);
    const [currentTerminal, setCurrentTerminal] = useState(null);


    const [formData, setFormData] = useState({
        name: '',
        gateNo: ''
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        fetchTerminals();
    }, []);

    const fetchTerminals = async () => {
        try {
            const response = await terminalsAPI.getAll();
            setTerminals(response.data);
            setLoading(false);
        } catch (error) {
            setToast({ message: 'Error fetching terminals', type: 'error' });
            setLoading(false);
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name || formData.name.trim() === '') {
            newErrors.name = 'Terminal name is required';
        }

        if (!formData.gateNo || formData.gateNo.trim() === '') {
            newErrors.gateNo = 'Gate number is required';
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
                name: formData.name.trim(),
                gateNo: formData.gateNo.trim()
            };

            if (editMode && currentTerminal) {
                await terminalsAPI.update(currentTerminal.id, payload);
                setToast({ message: 'Terminal updated successfully!', type: 'success' });
            } else {
                await terminalsAPI.create(payload);
                setToast({ message: 'Terminal added successfully!', type: 'success' });
            }

            setShowModal(false);
            resetForm();
            fetchTerminals();
        } catch (error) {
            console.error('Error saving terminal:', error);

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

    const handleEdit = (terminal) => {
        setCurrentTerminal(terminal);
        setFormData({
            name: terminal.name || '',
            gateNo: terminal.gateNo || ''
        });
        setEditMode(true);
        setShowModal(true);
        setErrors({});
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this terminal?')) {
            return;
        }

        try {
            await terminalsAPI.delete(id);
            setToast({ message: 'Terminal deleted successfully!', type: 'success' });
            fetchTerminals();
        } catch (error) {
            setToast({
                message: error.response?.data?.message || 'Failed to delete terminal',
                type: 'error'
            });
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            gateNo: ''
        });
        setErrors({});
        setEditMode(false);
        setCurrentTerminal(null);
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
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            </div>
        );
    }

    return (
        <div className="p-6">
            {toast && <Toast {...toast} onClose={() => setToast(null)} />}

            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Terminals & Gates</h1>
                    <p className="text-gray-600 mt-1">Manage airport terminals and gate assignments</p>
                </div>
                <button
                    onClick={() => {
                        resetForm();
                        setShowModal(true);
                    }}
                    className="bg-purple-500 text-white px-6 py-3 rounded-lg flex items-center hover:bg-purple-600 transition-colors shadow-md"
                >
                    <Plus size={20} className="mr-2" />
                    Add Terminal
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {terminals.length === 0 ? (
                    <div className="col-span-full text-center py-12 bg-white rounded-xl shadow-md">
                        <Building className="mx-auto text-gray-400 mb-4" size={48} />
                        <p className="text-gray-500 text-lg">No terminals found. Add your first terminal!</p>
                    </div>
                ) : (
                    terminals.map((terminal) => (
                        <div
                            key={terminal.id}
                            className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-xl font-bold text-gray-800">{terminal.name}</h3>
                                    <p className="text-gray-600 mt-1">Gate {terminal.gateNo}</p>
                                </div>
                                <div className="bg-purple-100 p-3 rounded-lg">
                                    <Building className="text-purple-600" size={28} />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600 text-sm">Terminal ID:</span>
                                    <span className="font-semibold text-gray-800">{terminal.id}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600 text-sm">Gate Number:</span>
                                    <span className="font-semibold text-gray-800">{terminal.gateNo}</span>
                                </div>
                            </div>

                            <div className="mt-4 pt-4 border-t border-gray-200">
                                <div className="flex space-x-2">
                                    <button
                                        onClick={() => handleEdit(terminal)}
                                        className="flex-1 py-2 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition-colors font-medium flex items-center justify-center gap-2"
                                    >
                                        <Edit2 size={16} />
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(terminal.id)}
                                        className="flex-1 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors font-medium flex items-center justify-center gap-2"
                                    >
                                        <Trash2 size={16} />
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <Modal
                isOpen={showModal}
                onClose={() => {
                    setShowModal(false);
                    resetForm();
                }}
                title={editMode ? 'Edit Terminal' : 'Add New Terminal'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
             
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Terminal Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="name"
                            required
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${errors.name ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="Terminal 1"
                            value={formData.name}
                            onChange={handleChange}
                        />
                        {errors.name && (
                            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Gate Number <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="gateNo"
                            required
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${errors.gateNo ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="A1"
                            value={formData.gateNo}
                            onChange={handleChange}
                        />
                        {errors.gateNo && (
                            <p className="text-red-500 text-sm mt-1">{errors.gateNo}</p>
                        )}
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
                            className="px-6 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
                        >
                            {editMode ? 'Update Terminal' : 'Add Terminal'}
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default TerminalsManagement;