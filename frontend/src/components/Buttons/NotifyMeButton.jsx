import { useState } from "react";
import axios from "axios";
import { Bell } from "lucide-react";

const NotifyMeButton = ({ productId, email }) => {
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);
    const [showNotification, setShowNotification] = useState(false); // New state for popup
    const token = localStorage.getItem("accessToken");

    // Function to handle subscription
    const subscribeForNotification = async () => {
        try {
            await axios.post(
                `http://localhost:8080/api/stock/subscribe?email=${email}&productId=${productId}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            setIsSubscribed(true);
            setShowNotification(true); // Show notification

            // Hide the notification after 3 seconds
            setTimeout(() => {
                setShowNotification(false);
            }, 3000);
        } catch (error) {
            console.error("Error subscribing for notifications", error);
        }
    };

    // Handle click action
    const handleSubscribeClick = async () => {
        setIsAnimating(true);
        setTimeout(() => setIsAnimating(false), 300);

        if (!isSubscribed) {
            await subscribeForNotification();
        }
    };

    return (
        <>
            {/* Notification Popup */}
            {showNotification && (
                <div className="fixed top-5 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded-lg shadow-md transition-opacity duration-300">
                    You will receive an email when this item is available again.
                </div>
            )}

            {/* Notify Me Button */}
            <button onClick={handleSubscribeClick} className="focus:outline-none" disabled={isSubscribed}>
                <Bell
                    size={30}
                    className={`transition-all duration-300 ${
                        isAnimating ? "scale-125" : "scale-100"
                    } ${
                        isSubscribed ? "text-green-500 animate-shake" : "text-gray-500 hover:text-gray-700"
                    }`}
                />
            </button>

            {/* Tailwind CSS Keyframe Animation */}
            <style>
                {`
                @keyframes shake {
                    0%, 100% { transform: rotate(0deg); }
                    25% { transform: rotate(-10deg); }
                    50% { transform: rotate(10deg); }
                    75% { transform: rotate(-10deg); }
                }
                .animate-shake {
                    animation: shake 0.5s ease-in-out infinite;
                }
                `}
            </style>
        </>
    );
};

export default NotifyMeButton;
