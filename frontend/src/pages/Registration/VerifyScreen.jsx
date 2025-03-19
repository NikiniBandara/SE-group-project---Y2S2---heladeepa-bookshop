import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { CheckCircle, XCircle, RefreshCcw } from "lucide-react"; // Icons

const VerifyScreen = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [email, setEmail] = useState("");

    useEffect(() => {
        const token = searchParams.get("token");
        const emailParam = searchParams.get("email");
        if (emailParam) setEmail(emailParam); // Save email for resend

        if (token) {
            axios
                .get(`http://localhost:8080/auth/verify?token=${token}`)
                .then((res) => {
                    setMessage(res.data);
                    setError("");
                })
                .catch((err) => {
                    setMessage("");
                    setError(err.response?.data || "Verification failed.");
                });
        } else {
            setError("Invalid verification token.");
        }
    }, [searchParams]);

    const handleResend = async () => {
        if (!email) {
            alert("Email not found in query params.");
            return;
        }
        try {
            const res = await axios.post("http://localhost:8080/auth/resendVerification", { email });
            alert(res.data || "Verification email resent.");
        } catch (err) {
            alert(err.response?.data || "Failed to resend verification email.");
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md text-center">
            {message && (
                <>
                    <CheckCircle className="text-green-500 mx-auto mb-2" size={40} />
                    <p className="text-green-700 text-lg font-semibold">{message}</p>
                    <button
                        onClick={() => navigate("/login")}
                        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                        Go to Login
                    </button>
                </>
            )}

            {error && (
                <>
                    <XCircle className="text-red-500 mx-auto mb-2" size={40} />
                    <p className="text-red-700 text-lg font-semibold">{error}</p>
                    <button
                        onClick={handleResend}
                        className="mt-4 px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 flex items-center justify-center gap-2 mx-auto"
                    >
                        <RefreshCcw size={16} /> Resend Verification Email
                    </button>
                </>
            )}
        </div>
    );
};

export default VerifyScreen;