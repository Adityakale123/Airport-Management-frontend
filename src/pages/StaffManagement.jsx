import React, { useEffect, useState } from 'react';
import { Plus, UserCog, X } from 'lucide-react';
import { staffAPI } from '../services/api';
import Toast from '../components/common/Toast';

const StaffManagement = () => {
    const [staffList, setStaffList] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [toast, setToast] = useState(null);
    const [newStaff, setNewStaff] = useState({
        name: '',
        role: 'PILOT',
        assignedFlight: ''
    });

    const fetchStaff = async () => {
        try {
            const response = await staffAPI.getAll();
            setStaffList(response.data);
        } catch (error) {
            console.error(error);
            showToast('Failed to load staff data', 'error');
        }
    };

    useEffect(() => {
        fetchStaff();
    }, []);

    const showToast = (message, type) => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    const handleChange = (e) => {
        setNewStaff({ ...newStaff, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await staffAPI.create(newStaff);
            showToast('Staff added successfully', 'success');
            fetchStaff();
            setShowModal(false);
            setNewStaff({ name: '', role: 'PILOT', assignedFlight: '' });
        } catch (error) {
            showToast('Error adding staff', 'error');
        }
    };

    return (
        <div className="p-6">
            {toast && <Toast {...toast} onClose={() => setToast(null)} />}

            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-semibold text-gray-800 flex items-center gap-2">
                    <UserCog size={24} className="text-indigo-600" /> Staff Management
                </h1>
                <button
                    onClick={() => setShowModal(true)}
                    className="flex items-center bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition-all"
                >
                    <Plus size={18} className="mr-2" /> Add Staff
                </button>
            </div>

            <div className="overflow-x-auto bg-white rounded-2xl shadow-md">
                <table className="min-w-full border-collapse text-left">
                    <thead>
                        <tr className="bg-gray-100 text-gray-700 text-sm uppercase">
                            <th className="px-6 py-3">ID</th>
                            <th className="px-6 py-3">Name</th>
                            <th className="px-6 py-3">Role</th>
                            <th className="px-6 py-3">Assigned Flight</th>
                            {/* <th className="px-6 py-3">Created At</th> */}
                        </tr>
                    </thead>
                    <tbody>
                        {staffList.length > 0 ? (
                            staffList.map((staff) => (
                                <tr key={staff.id} className="border-t hover:bg-gray-50">
                                    <td className="px-6 py-3">{staff.id}</td>
                                    <td className="px-6 py-3 font-medium text-gray-900">{staff.name}</td>
                                    <td className="px-6 py-3 text-gray-700">{staff.role}</td>
                                    <td className="px-6 py-3 text-gray-700">{staff.assignedFlight || '-'}</td>
                                    {/* <td className="px-6 py-3 text-gray-600">
                                        {new Date(staff.createdAt).toLocaleString()}
                                    </td> */}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="text-center py-6 text-gray-500">
                                    No staff members found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 relative">
                        <button
                            className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
                            onClick={() => setShowModal(false)}
                        >
                            <X size={20} />
                        </button>
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">Add New Staff</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-gray-700 mb-1">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={newStaff.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                                />
                            </div>

                     
                            <div>
                                <label className="block text-gray-700 mb-1">Role</label>
                                <select
                                    name="role"
                                    value={newStaff.role}
                                    onChange={handleChange}
                                    required
                                    className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                                >
                                    <option value="PILOT">Pilot</option>
                                    <option value="CABIN_CREW">Cabin Crew</option>
                                    <option value="GROUND_STAFF">Ground Staff</option>
                                    <option value="ENGINEER">Engineer</option>
                                    <option value="SECURITY">Security</option>
                                    <option value="MANAGER">Manager</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-gray-700 mb-1">Assigned Flight</label>
                                <input
                                    type="text"
                                    name="assignedFlight"
                                    value={newStaff.assignedFlight}
                                    onChange={handleChange}
                                    placeholder="e.g., AI203"
                                    className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-indigo-600 text-white py-2 rounded-xl hover:bg-indigo-700 transition-all"
                            >
                                Save Staff
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StaffManagement;
// import React, { useState, useEffect } from 'react';
// import { Plus } from 'lucide-react';
// import { staffAPI } from '../services/api';
// import Toast from '../components/common/Toast';
// import Modal from '../components/common/Modal';

// const StaffManagement = () => {
//     const [staff, setStaff] = useState([]);
//     const [showModal, setShowModal] = useState(false);
//     const [toast, setToast] = useState(null);
//     const [loading, setLoading] = useState(true);
//     const [formData, setFormData] = useState({
//         firstName: '',
//         lastName: '',
//         email: '',
//         phone: '',
//         position: 'PILOT',
//         department: '',
//         employeeId: ''
//     });

//     useEffect(() => {
//         fetchStaff();
//     }, []);

//     const fetchStaff = async () => {
//         try {
//             const response = await staffAPI.getAll();
//             setStaff(response.data);
//             setLoading(false);
//         } catch (error) {
//             setToast({ message: 'Error fetching staff', type: 'error' });
//             setLoading(false);
//         }
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         try {
//             await staffAPI.create(formData);
//             setToast({ message: 'Staff member added successfully!', type: 'success' });
//             setShowModal(false);
//             resetForm();
//             fetchStaff();
//         } catch (error) {
//             setToast({
//                 message: error.response?.data?.message || 'Operation failed',
//                 type: 'error'
//             });
//         }
//     };

//     const resetForm = () => {
//         setFormData({
//             firstName: '',
//             lastName: '',
//             email: '',
//             phone: '',
//             position: 'PILOT',
//             department: '',
//             employeeId: ''
//         });
//     };

//     const getPositionColor = (position) => {
//         const colors = {
//             PILOT: 'bg-blue-100 text-blue-600',
//             CABIN_CREW: 'bg-purple-100 text-purple-600',
//             GROUND_STAFF: 'bg-green-100 text-green-600',
//             ENGINEER: 'bg-orange-100 text-orange-600',
//             SECURITY: 'bg-red-100 text-red-600',
//             MANAGER: 'bg-indigo-100 text-indigo-600'
//         };
//         return colors[position] || 'bg-gray-100 text-gray-600';
//     };

//     if (loading) {
//         return (
//             <div className="p-6 flex items-center justify-center h-full">
//                 <div className="text-xl text-gray-600">Loading staff...</div>
//             </div>
//         );
//     }

//     return (
//         <div className="p-6">
//             {toast && <Toast {...toast} onClose={() => setToast(null)} />}

//             <div className="flex justify-between items-center mb-6">
//                 <div>
//                     <h1 className="text-3xl font-bold text-gray-800">Staff Management</h1>
//                     <p className="text-gray-600 mt-1">Manage pilots, crew, and airport staff</p>
//                 </div>
//                 <button
//                     onClick={() => setShowModal(true)}
//                     className="bg-orange-500 text-white px-6 py-3 rounded-lg flex items-center hover:bg-orange-600 transition-colors shadow-md"
//                 >
//                     <Plus size={20} className="mr-2" />
//                     Add Staff
//                 </button>
//             </div>

//             <div className="bg-white rounded-xl shadow-md overflow-hidden">
//                 <div className="overflow-x-auto">
//                     <table className="w-full">
//                         <thead className="bg-gray-50">
//                             <tr>
//                                 <th className="text-left py-4 px-6 text-gray-600 font-semibold">Employee ID</th>
//                                 <th className="text-left py-4 px-6 text-gray-600 font-semibold">Name</th>
//                                 <th className="text-left py-4 px-6 text-gray-600 font-semibold">Position</th>
//                                 <th className="text-left py-4 px-6 text-gray-600 font-semibold">Department</th>
//                                 <th className="text-left py-4 px-6 text-gray-600 font-semibold">Email</th>
//                                 <th className="text-left py-4 px-6 text-gray-600 font-semibold">Phone</th>
//                             </tr>
//                         </thead>
//                         <tbody>
//                             {staff.map((member) => (
//                                 <tr key={member.id} className="border-b hover:bg-gray-50 transition-colors">
//                                     <td className="py-4 px-6 font-mono text-sm">{member.employeeId}</td>
//                                     <td className="py-4 px-6 font-medium">
//                                         {member.firstName} {member.lastName}
//                                     </td>
//                                     <td className="py-4 px-6">
//                                         <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getPositionColor(member.position)}`}>
//                                             {member.position.replace('_', ' ')}
//                                         </span>
//                                     </td>
//                                     <td className="py-4 px-6">{member.department}</td>
//                                     <td className="py-4 px-6">{member.email}</td>
//                                     <td className="py-4 px-6">{member.phone}</td>
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>
//                 </div>
//             </div>

//             {/* Add Staff Modal */}
//             <Modal
//                 isOpen={showModal}
//                 onClose={() => {
//                     setShowModal(false);
//                     resetForm();
//                 }}
//                 title="Add New Staff Member"
//             >
//                 <form onSubmit={handleSubmit} className="space-y-4">
//                     <div className="grid grid-cols-2 gap-4">
//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-1">
//                                 First Name *
//                             </label>
//                             <input
//                                 type="text"
//                                 required
//                                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
//                                 placeholder="John"
//                                 value={formData.firstName}
//                                 onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
//                             />
//                         </div>
//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-1">
//                                 Last Name *
//                             </label>
//                             <input
//                                 type="text"
//                                 required
//                                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
//                                 placeholder="Smith"
//                                 value={formData.lastName}
//                                 onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
//                             />
//                         </div>
//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-1">
//                                 Email *
//                             </label>
//                             <input
//                                 type="email"
//                                 required
//                                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
//                                 placeholder="john.smith@airport.com"
//                                 value={formData.email}
//                                 onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                             />
//                         </div>
//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-1">
//                                 Phone *
//                             </label>
//                             <input
//                                 type="tel"
//                                 required
//                                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
//                                 placeholder="+1234567890"
//                                 value={formData.phone}
//                                 onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
//                             />
//                         </div>
//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-1">
//                                 Employee ID *
//                             </label>
//                             <input
//                                 type="text"
//                                 required
//                                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
//                                 placeholder="EMP001"
//                                 value={formData.employeeId}
//                                 onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
//                             />
//                         </div>
//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-1">
//                                 Position *
//                             </label>
//                             <select
//                                 required
//                                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
//                                 value={formData.position}
//                                 onChange={(e) => setFormData({ ...formData, position: e.target.value })}
//                             >
//                                 <option value="PILOT">Pilot</option>
//                                 <option value="CABIN_CREW">Cabin Crew</option>
//                                 <option value="GROUND_STAFF">Ground Staff</option>
//                                 <option value="ENGINEER">Engineer</option>
//                                 <option value="SECURITY">Security</option>
//                                 <option value="MANAGER">Manager</option>
//                             </select>
//                         </div>
//                         <div className="col-span-2">
//                             <label className="block text-sm font-medium text-gray-700 mb-1">
//                                 Department *
//                             </label>
//                             <input
//                                 type="text"
//                                 required
//                                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
//                                 placeholder="Operations"
//                                 value={formData.department}
//                                 onChange={(e) => setFormData({ ...formData, department: e.target.value })}
//                             />
//                         </div>
//                     </div>

//                     <div className="flex justify-end space-x-3 mt-6 pt-4 border-t">
//                         <button
//                             type="button"
//                             onClick={() => {
//                                 setShowModal(false);
//                                 resetForm();
//                             }}
//                             className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
//                         >
//                             Cancel
//                         </button>
//                         <button
//                             type="submit"
//                             className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
//                         >
//                             Add Staff Member
//                         </button>
//                     </div>
//                 </form>
//             </Modal>
//         </div>
//     );
// };

// export default StaffManagement;




