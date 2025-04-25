// AdminDashboard.jsx
import React from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';

const DashboardCard = ({ title, value, icon }) => (
    <div className="bg-white rounded-2xl shadow-md p-4 flex items-center space-x-4">
        <div className="text-3xl">{icon}</div>
        <div>
            <h3 className="text-sm text-gray-500">{title}</h3>
            <p className="text-xl font-semibold">{value}</p>
        </div>
    </div>
);

const recentOrders = [
    { id: 'ORD123', customerName: 'John Doe', total: 2400, date: '2025-04-20' },
    { id: 'ORD124', customerName: 'Jane Smith', total: 3100, date: '2025-04-21' },
    { id: 'ORD125', customerName: 'Sam Wilson', total: 1250, date: '2025-04-22' },
];

const monthlySalesData = [
    { month: 'Jan', sales: 12000 },
    { month: 'Feb', sales: 18500 },
    { month: 'Mar', sales: 14200 },
    { month: 'Apr', sales: 20400 },
];

const AdminDashboard = () => {
    // These values can be dynamically fetched from your backend
    const totalProducts = 128;
    const totalOrders = 45;
    const monthlySales = 20400;
    const lowStockCount = 7;

    return (
        <div className="p-6">
            <h1 className="text-2xl font-semibold mb-6">📊 Admin Dashboard</h1>

            {/* Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <DashboardCard title="Total Products" value={totalProducts} icon="📦" />
                <DashboardCard title="Total Orders" value={totalOrders} icon="🛒" />
                <DashboardCard title="Sales This Month" value={`Rs. ${monthlySales}`} icon="💵" />
                <DashboardCard title="Low Stock Items" value={lowStockCount} icon="🔻" />
            </div>

            {/* Recent Orders */}
            <div className="mt-10">
                <h2 className="text-lg font-semibold mb-4">🕒 Recent Orders</h2>
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white rounded-xl shadow-md overflow-hidden">
                        <thead className="bg-gray-100">
                        <tr>
                            <th className="text-left p-3">Order ID</th>
                            <th className="text-left p-3">Customer</th>
                            <th className="text-left p-3">Total</th>
                            <th className="text-left p-3">Date</th>
                        </tr>
                        </thead>
                        <tbody>
                        {recentOrders.map((order) => (
                            <tr key={order.id} className="border-t">
                                <td className="p-3">{order.id}</td>
                                <td className="p-3">{order.customerName}</td>
                                <td className="p-3">Rs. {order.total}</td>
                                <td className="p-3">{order.date}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Monthly Sales Chart */}
            <div className="mt-10">
                <h2 className="text-lg font-semibold mb-4">📈 Monthly Sales Chart</h2>
                <div className="bg-white p-4 rounded-xl shadow-md">
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={monthlySalesData}>
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Line type="monotone" dataKey="sales" stroke="#3B82F6" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
