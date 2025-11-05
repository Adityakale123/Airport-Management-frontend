import React, { useState } from 'react';
import { Plane } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Toast from '../../components/common/Toast';

const Login = ({ onNavigate }) => {
    const { login } = useAuth();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [toast, setToast] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await login(formData.email, formData.password);
            setToast({ message: 'Login successful!', type: 'success' });
            setTimeout(() => onNavigate('dashboard'), 1000);
        } catch (error) {
            setToast({
                message: error.response?.data?.message || 'Login failed. Please check your credentials.',
                type: 'error'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
            {toast && <Toast {...toast} onClose={() => setToast(null)} />}

            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
                <div className="text-center mb-8">
                    <div className="bg-blue-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Plane className="text-white" size={32} />
                    </div>
                    <h1 className="text-3xl font-bold text-gray-800">Airport Management</h1>
                    <p className="text-gray-600 mt-2">Sign in to your account</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email Address
                        </label>
                        <input
                            type="email"
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            placeholder="admin@airport.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors disabled:bg-blue-300 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

         
                <div className="mt-6 text-center">
                    <button
                        onClick={() => onNavigate('register')}
                        className="text-blue-500 hover:text-blue-600 font-medium transition-colors"
                    >
                        Don't have an account? Register
                    </button>
                </div>

         
                {/* <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-gray-600 font-semibold mb-2">Demo Credentials:</p>
                    <p className="text-xs text-gray-600">Email: admin@airport.com</p>
                    <p className="text-xs text-gray-600">Password: admin123</p>
                </div> */}
            </div>
        </div>
    );
};

export default Login;