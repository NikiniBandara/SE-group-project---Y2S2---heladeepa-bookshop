import React, { useState } from 'react';
import axios from 'axios';
import { EyeIcon, EyeOffIcon } from '@heroicons/react/solid'; // Import from v1

const ResetPassword = ({ email, otp, onNext }) => {
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (newPassword !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        try {
            setLoading(true);
            setError('');

            // Backend request
            const response = await axios.post('http://localhost:8080/auth/reset-password', {
                email,
                otp,
                "password": newPassword,
            });

            console.log("Response:", response.data);
            alert("Password reset successful!");
            onNext(); // Move to success screen
        } catch (err) {
            console.error("Error response:", err.response?.data || err.message);
            setError(err.response?.data?.message || "Failed to reset password.");
        } finally {
            setLoading(false);
        }
    };

    const getPasswordStrength = (password) => {
        if (password.length === 0) return '';
        if (password.length < 4) return 'Weak';
        if (password.length >= 4 && password.length <= 7) return 'Medium';
        return 'Strong';
    };

    const passwordStrength = getPasswordStrength(newPassword);
    const isPasswordValid = newPassword === confirmPassword && newPassword.length > 0;

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center">Change your password</h2>

                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">New password</label>
                        <div className="relative">
                            <input
                                type={showNewPassword ? 'text' : 'password'}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                required
                            />
                            <button
                                type="button"
                                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                onClick={() => setShowNewPassword(!showNewPassword)}
                            >
                                {showNewPassword ? (
                                    <EyeOffIcon className="h-5 w-5 text-gray-500" />
                                ) : (
                                    <EyeIcon className="h-5 w-5 text-gray-500" />
                                )}
                            </button>
                        </div>
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">Confirm password</label>
                        <div className="relative">
                            <input
                                type={showConfirmPassword ? 'text' : 'password'}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                            />
                            <button
                                type="button"
                                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            >
                                {showConfirmPassword ? (
                                    <EyeOffIcon className="h-5 w-5 text-gray-500" />
                                ) : (
                                    <EyeIcon className="h-5 w-5 text-gray-500" />
                                )}
                            </button>
                        </div>
                    </div>

                    <div className="mb-6">
                        <p className={`text-sm ${
                            passwordStrength === 'Weak' ? 'text-red-500' :
                                passwordStrength === 'Medium' ? 'text-yellow-500' :
                                    passwordStrength === 'Strong' ? 'text-green-500' : ''
                        }`}>
                            Password Strength: {passwordStrength}
                        </p>
                    </div>

                    <button
                        type="submit"
                        className={`w-full bg-indigo-600 text-white py-2 px-4 rounded-md ${
                            isPasswordValid ? 'hover:bg-indigo-700' : 'opacity-50 cursor-not-allowed'
                        } focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2`}
                        disabled={!isPasswordValid || loading}
                    >
                        {loading ? 'Changing...' : 'CHANGE PASSWORD'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ResetPassword;
