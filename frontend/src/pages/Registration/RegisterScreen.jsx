import React, { useState } from 'react';
import axios from 'axios';

const RegisterScreen = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'CUSTOMER',
  });

  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const response = await axios.post('http://localhost:8080/auth/register', formData);
      console.log(response.data);
      setSuccessMsg('Registration successful! Please check your email to verify your account.');
    } catch (error) {
      console.error(error);
      setErrorMsg(
          error.response?.data?.message || 'Registration failed. Please try again.'
      );
    }
  };

  return (
      <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow-md bg-white">
        <h2 className="text-2xl font-semibold mb-4">Register</h2>

        {successMsg && <div className="mb-4 text-green-600 font-medium">{successMsg}</div>}
        {errorMsg && <div className="mb-4 text-red-600 font-medium">{errorMsg}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
          />
          <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
          />
          <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
          />
          <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-2 rounded"
          >
            Register
          </button>
        </form>
      </div>
  );
};

export default RegisterScreen;