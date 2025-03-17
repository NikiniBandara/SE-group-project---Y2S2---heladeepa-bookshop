const Success = () => {
    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100">
            <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                <h2 className="text-xl font-bold text-center text-green-600">Success!</h2>
                <p className="text-gray-600 text-center mt-2">Your password has been reset successfully.</p>
                <a href="/login" className="block mt-4 text-center text-blue-600">Go to Login</a>
            </div>
        </div>
    );
};

export default Success;
