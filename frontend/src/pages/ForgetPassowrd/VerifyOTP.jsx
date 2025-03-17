import { useState } from "react";

const VerifyOTP = ({ onNext }) => {
    const [otp, setOtp] = useState("");

    const handleVerify = (e) => {
        e.preventDefault();
        //need to do Back end API CALLING
        onNext();
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100">
            <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                <h2 className="text-xl font-bold text-center">Verify OTP</h2>
                <p className="text-gray-600 text-center mt-2">Enter the 6-digit OTP sent to your email.</p>

                <form onSubmit={handleVerify} className="mt-4">
                    <input
                        type="text"
                        placeholder="Enter OTP"
                        className="w-full p-2 border border-gray-300 rounded mt-2 text-center"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        required
                    />
                    <button type="submit" className="w-full mt-4 bg-green-600 text-white p-2 rounded">
                        Verify
                    </button>
                </form>
            </div>
        </div>
    );
};

export default VerifyOTP;
