import { useState } from "react";
import axios from "axios";

const RequestOTP = ({ onNext }) => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await axios.post('http://localhost:8080/auth/forgot-password', { email });
            alert(response.data);
            onNext(email); // Pass email to next step
        } catch (err) {
            setError("Email not found. Please try again.");
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100">
            <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                <h2 className="text-xl font-bold text-center">Forgot Password</h2>
                <p className="text-gray-600 text-center mt-2">Enter your email to receive a verification code.</p>

                {error && <p className="text-red-500 text-center">{error}</p>}

                <form onSubmit={handleSubmit} className="mt-4">
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="w-full p-2 border border-gray-300 rounded mt-2"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <button type="submit" className="w-full mt-4 bg-blue-600 text-white p-2 rounded cursor-pointer">
                        Send OTP
                    </button>
                </form>
            </div>
        </div>
    );
};

export default RequestOTP;
