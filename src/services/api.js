// ==========================================
// src/services/api.js
// Complete API Service for Airport Management System
// ==========================================

import axios from 'axios';

// API Base URL - Change this if your backend runs on a different port
const API_BASE_URL = 'http://localhost:8081/api';

// Create axios instance with default configuration
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000, // 10 seconds timeout
});

// Request Interceptor - Automatically add JWT token to all requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        console.error('Request Error:', error);
        return Promise.reject(error);
    }
);

// Response Interceptor - Handle errors globally
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // Handle 401 Unauthorized - redirect to login
        if (error.response && error.response.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }

        // Handle 403 Forbidden
        if (error.response && error.response.status === 403) {
            console.error('Access Forbidden:', error.response.data);
        }

        // Handle 500 Internal Server Error
        if (error.response && error.response.status === 500) {
            console.error('Server Error:', error.response.data);
        }

        return Promise.reject(error);
    }
);

// ==========================================
// AUTHENTICATION APIs
// ==========================================
export const authAPI = {
    /**
     * Login user
     * @param {Object} credentials - { email, password }
     * @returns {Promise} Response with token and user data
     */
    login: (credentials) => {
        return api.post('/auth/login', credentials);
    },

    /**
     * Register new user
     * @param {Object} userData - { name, email, password, role }
     * @returns {Promise} Response with registration status
     */
    register: (userData) => {
        return api.post('/auth/register', userData);
    },

    /**
     * Logout user (optional - mainly clears local storage)
     */
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        return Promise.resolve();
    },
};

// ==========================================
// FLIGHTS APIs
// ==========================================
export const flightsAPI = {
    /**
     * Get all flights
     * @returns {Promise} Array of flights
     */
    getAll: () => {
        return api.get('/flights');
    },

    /**
     * Get flight by ID
     * @param {number} id - Flight ID
     * @returns {Promise} Flight object
     */
    getById: (id) => {
        return api.get(`/flights/${id}`);
    },

    /**
     * Create new flight
     * @param {Object} data - Flight data
     * @returns {Promise} Created flight
     */
    create: (data) => {
        return api.post('/flights', data);
    },

    /**
     * Update existing flight
     * @param {number} id - Flight ID
     * @param {Object} data - Updated flight data
     * @returns {Promise} Updated flight
     */
    update: (id, data) => {
        return api.put(`/flights/${id}`, data);
    },

    /**
     * Delete flight
     * @param {number} id - Flight ID
     * @returns {Promise} Deletion status
     */
    delete: (id) => {
        return api.delete(`/flights/${id}`);
    },

    /**
     * Get flights by status
     * @param {string} status - Flight status (SCHEDULED, DEPARTED, ARRIVED, etc.)
     * @returns {Promise} Array of flights
     */
    getByStatus: (status) => {
        return api.get(`/flights/status/${status}`);
    },
};

// ==========================================
// PASSENGERS APIs
// ==========================================
export const passengersAPI = {
    /**
     * Get all passengers
     * @returns {Promise} Array of passengers
     */
    getAll: () => {
        return api.get('/passengers');
    },

    /**
     * Get passenger by ID
     * @param {number} id - Passenger ID
     * @returns {Promise} Passenger object
     */
    getById: (id) => {
        return api.get(`/passengers/${id}`);
    },

    /**
     * Create new passenger
     * @param {Object} data - Passenger data
     * @returns {Promise} Created passenger
     */
    create: (data) => {
        return api.post('/passengers', data);
    },

    /**
     * Update existing passenger
     * @param {number} id - Passenger ID
     * @param {Object} data - Updated passenger data
     * @returns {Promise} Updated passenger
     */
    update: (id, data) => {
        return api.put(`/passengers/${id}`, data);
    },

    /**
     * Delete passenger
     * @param {number} id - Passenger ID
     * @returns {Promise} Deletion status
     */
    delete: (id) => {
        return api.delete(`/passengers/${id}`);
    },

    /**
     * Search passengers by name or passport
     * @param {string} query - Search query
     * @returns {Promise} Array of matching passengers
     */
    search: (query) => {
        return api.get(`/passengers/search?q=${query}`);
    },
};

// ==========================================
// STAFF APIs
// ==========================================
export const staffAPI = {
    /**
     * Get all staff members
     * @returns {Promise} Array of staff
     */
    getAll: () => {
        return api.get('/staff');
    },

    /**
     * Get staff by ID
     * @param {number} id - Staff ID
     * @returns {Promise} Staff object
     */
    getById: (id) => {
        return api.get(`/staff/${id}`);
    },

    /**
     * Create new staff member
     * @param {Object} data - Staff data
     * @returns {Promise} Created staff
     */
    create: (data) => {
        return api.post('/staff', data);
    },

    /**
     * Update existing staff member
     * @param {number} id - Staff ID
     * @param {Object} data - Updated staff data
     * @returns {Promise} Updated staff
     */
    update: (id, data) => {
        return api.put(`/staff/${id}`, data);
    },

    /**
     * Delete staff member
     * @param {number} id - Staff ID
     * @returns {Promise} Deletion status
     */
    delete: (id) => {
        return api.delete(`/staff/${id}`);
    },

    /**
     * Get staff by position
     * @param {string} position - Position (PILOT, CABIN_CREW, etc.)
     * @returns {Promise} Array of staff
     */
    getByPosition: (position) => {
        return api.get(`/staff/position/${position}`);
    },
};

// ==========================================
// TERMINALS APIs
// ==========================================
export const terminalsAPI = {
    /**
     * Get all terminals
     * @returns {Promise} Array of terminals
     */
    getAll: () => {
        return api.get('/terminals');
    },

    /**
     * Get terminal by ID
     * @param {number} id - Terminal ID
     * @returns {Promise} Terminal object
     */
    getById: (id) => {
        return api.get(`/terminals/${id}`);
    },

    /**
     * Create new terminal
     * @param {Object} data - Terminal data
     * @returns {Promise} Created terminal
     */
    create: (data) => {
        return api.post('/terminals', data);
    },

    /**
     * Update existing terminal
     * @param {number} id - Terminal ID
     * @param {Object} data - Updated terminal data
     * @returns {Promise} Updated terminal
     */
    update: (id, data) => {
        return api.put(`/terminals/${id}`, data);
    },

    /**
     * Delete terminal
     * @param {number} id - Terminal ID
     * @returns {Promise} Deletion status
     */
    delete: (id) => {
        return api.delete(`/terminals/${id}`);
    },

    /**
     * Get available terminals
     * @returns {Promise} Array of available terminals
     */
    getAvailable: () => {
        return api.get('/terminals/available');
    },
};

// ==========================================
// BOOKINGS APIs
// ==========================================
export const bookingsAPI = {
    /**
     * Get all bookings
     * @returns {Promise} Array of bookings
     */
    getAll: () => {
        return api.get('/bookings');
    },

    /**
     * Get booking by ID
     * @param {number} id - Booking ID
     * @returns {Promise} Booking object
     */
    getById: (id) => {
        return api.get(`/bookings/${id}`);
    },

    /**
     * Create new booking
     * @param {Object} data - Booking data
     * @returns {Promise} Created booking
     */
    create: (data) => {
        return api.post('/bookings', data);
    },

    /**
     * Update existing booking
     * @param {number} id - Booking ID
     * @param {Object} data - Updated booking data
     * @returns {Promise} Updated booking
     */
    update: (id, data) => {
        return api.put(`/bookings/${id}`, data);
    },

    /**
     * Delete booking
     * @param {number} id - Booking ID
     * @returns {Promise} Deletion status
     */
    delete: (id) => {
        return api.delete(`/bookings/${id}`);
    },

    /**
     * Get bookings by passenger ID
     * @param {number} passengerId - Passenger ID
     * @returns {Promise} Array of bookings
     */
    getByPassenger: (passengerId) => {
        return api.get(`/bookings/passenger/${passengerId}`);
    },

    /**
     * Get bookings by flight ID
     * @param {number} flightId - Flight ID
     * @returns {Promise} Array of bookings
     */
    getByFlight: (flightId) => {
        return api.get(`/bookings/flight/${flightId}`);
    },

    /**
     * Check-in booking
     * @param {number} id - Booking ID
     * @returns {Promise} Updated booking with checked-in status
     */
    checkIn: (id) => {
        return api.put(`/bookings/${id}/checkin`);
    },

    /**
     * Cancel booking
     * @param {number} id - Booking ID
     * @returns {Promise} Updated booking with cancelled status
     */
    cancel: (id) => {
        return api.put(`/bookings/${id}/cancel`);
    },
};

// ==========================================
// DASHBOARD/STATISTICS APIs (Optional)
// ==========================================
export const dashboardAPI = {
    /**
     * Get dashboard statistics
     * @returns {Promise} Dashboard data
     */
    getStatistics: () => {
        return api.get('/dashboard/statistics');
    },

    /**
     * Get revenue data
     * @returns {Promise} Revenue statistics
     */
    getRevenue: () => {
        return api.get('/dashboard/revenue');
    },
};

// Export the axios instance for custom requests
export default api;