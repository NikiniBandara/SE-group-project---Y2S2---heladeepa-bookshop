import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const RegisterScreen = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'CUSTOMER',
    });

    const [successMsg, setSuccessMsg] = useState('');
    const [loading, setLoading] = useState(false);
    const [isFormVisible, setIsFormVisible] = useState(true);

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSuccessMsg('');
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:8080/auth/register', formData);
            console.log(response.data);
            setSuccessMsg('Registration successful! Please check your email to verify your account.');
            setIsFormVisible(false);
        } catch (error) {
            console.error(error);
            if (error.response?.data?.message?.includes('Duplicate entry')) {
                setSuccessMsg(
                    'Email is already registered. Please check your inbox to verify your account or try logging in.'
                );
            } else {
                setSuccessMsg(error.response?.data?.message || 'Registration failed. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
        <div className="w-full bg-white rounded-lg shadow dark:border sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
                <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                    {!isFormVisible ? (
                        // Success or Error Message View Only
                        <div
                            className={`text-sm font-medium text-center p-4 rounded border ${
                                successMsg.includes('successful')
                                    ? 'text-green-700 bg-green-100 border-green-300'
                                    : 'text-red-700 bg-red-100 border-red-300'
                            }`}
                        >
                            {successMsg}
                        </div>
                    ) : (
                        <>
                            <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white text-center">
                                Create an account
                            </h1>

                            {/* Show error only when form is visible */}
                            {successMsg && (
                                <div
                                    className={`text-sm font-medium text-center mb-4 p-3 rounded border ${
                                        successMsg.includes('successful')
                                            ? 'text-green-700 bg-green-100 border-green-300'
                                            : 'text-red-700 bg-red-100 border-red-300'
                                    }`}
                                >
                                    {successMsg}
                                </div>
                            )}

                            <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit}>
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                                    >
                                        Your name
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        id="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                        placeholder="John Doe"
                                        required
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                                    >
                                        Your email
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        id="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                        placeholder="name@company.com"
                                        required
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="password"
                                        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                                    >
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        name="password"
                                        id="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="••••••••"
                                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                        required
                                    />
                                </div>

                                {loading ? (
                                    <div className="flex justify-center mb-4">
                                        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                                    </div>
                                ) : (
                                    <button
                                        type="submit"
                                        className="w-full text-white bg-blue-600 border border-blue-700 hover:bg-blue-700 hover:border-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center cursor-pointer"
                                        disabled={loading}
                                    >
                                        Create an account
                                    </button>
                                )}

                                <p className="text-sm font-light text-gray-500 dark:text-gray-400 text-center">
                                    Already have an account?{' '}
                                    <Link
                                        to="/"
                                        className="font-medium text-blue-600 hover:underline dark:text-blue-400"
                                    >
                                        Login here
                                    </Link>
                                </p>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RegisterScreen;