import { useState, useEffect } from "react";
import { message } from "antd";
import axios from "axios";

const AdminPromotionsPanel = () => {
    const [promotions, setPromotions] = useState([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingPromo, setEditingPromo] = useState(null);
    const [formData, setFormData] = useState({
        discount: "",
        startDate: "",
        expiryDate: "",
        products: "",
        status: "ACTIVE",
    });

    useEffect(() => {
        fetchPromotions();
    }, []);

    const fetchPromotions = async () => {
        try {
            const { data } = await axios.get("/api/promotions");
            setPromotions(Array.isArray(data) ? data : []);
        } catch (error) {
            message.error("Failed to fetch promotions.");
        }
    };

    const handleSave = async () => {
        if (!formData.discount || !formData.startDate || !formData.expiryDate || !formData.products || !formData.status) {
            message.error("Please fill in all fields.");
            return;
        }

        // Ensure expiry date is after start date
        if (new Date(formData.expiryDate) <= new Date(formData.startDate)) {
            message.error("Expiry date must be after the start date.");
            return;
        }

        try {
            // Format the date fields
            const formattedData = {
                ...formData,
                startDate: new Date(formData.startDate).toISOString(),
                expiryDate: new Date(formData.expiryDate).toISOString(),
            };

            if (editingPromo) {
                await axios.put(`/api/promotions/${editingPromo.id}`, formattedData);
                message.success("Promotion updated!");
            } else {
                await axios.post("/api/promotions", formattedData);
                message.success("Promotion created!");
            }

            fetchPromotions();
            setModalOpen(false);
            setEditingPromo(null);
            setFormData({ discount: "", startDate: "", expiryDate: "", products: "", status: "ACTIVE" });
        } catch (error) {
            message.error("Failed to save promotion.");
        }
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`/api/promotions/${id}`);
            message.success("Promotion deleted!");
            fetchPromotions();
        } catch (error) {
            message.error("Failed to delete promotion.");
        }
    };

    return (
        <div className="p-6 bg-[#EAE1BD] min-h-screen">
            <h2 className="text-2xl font-semibold text-[#B97B41] mb-4">Manage Promotions</h2>
            <button
                className="bg-[#B97B41] text-white px-4 py-2 rounded-lg hover:bg-[#C7995C] transition-all duration-300 cursor-pointer"
                onClick={() => setModalOpen(true)}
            >
                Add Promotion
            </button>

            <div className="mt-4 bg-white shadow-lg rounded-lg overflow-hidden">
                <table className="w-full border-collapse">
                    <thead className="bg-[#DFCB9B] text-[#B97B41]">
                    <tr>
                        <th className="p-3 text-left">Discount</th>
                        <th className="p-3 text-left">Start Date</th>
                        <th className="p-3 text-left">Expiry Date</th>
                        <th className="p-3 text-left">Products</th>
                        <th className="p-3 text-left">Status</th>
                        <th className="p-3 text-center">Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {promotions.length > 0 ? promotions.map((promo) => (
                        <tr key={promo.id} className="border-b bg-[#D4B57D] hover:bg-[#DFCB9B] transition-all duration-200">
                            <td className="p-3">{promo.discountPercentage}%</td>
                            <td className="p-3">{new Date(promo.startDate).toLocaleDateString()}</td>
                            <td className="p-3">{new Date(promo.expiryDate).toLocaleDateString()}</td>
                            <td className="p-3">{promo.applicableProducts}</td>
                            <td className="p-3">{promo.status}</td>
                            <td className="p-3 text-center">
                                <button
                                    className="bg-[#C7995C] text-white px-3 py-1 rounded-lg mr-2 hover:bg-[#B97B41] transition-all duration-300 cursor-pointer"
                                    onClick={() => {
                                        setEditingPromo(promo);
                                        setFormData({
                                            discount: promo.discountPercentage,
                                            startDate: promo.startDate.split('T')[0],
                                            expiryDate: promo.expiryDate.split('T')[0],
                                            products: promo.applicableProducts,
                                            status: promo.status,
                                        });
                                        setModalOpen(true);
                                    }}
                                >
                                    Edit
                                </button>
                                <button
                                    className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-700 transition-all duration-300 cursor-pointer"
                                    onClick={() => handleDelete(promo.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    )) : <tr><td colSpan="6" className="p-3 text-center">No promotions available.</td></tr>}
                    </tbody>
                </table>
            </div>

            {modalOpen && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 transition-all duration-300">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                        <h3 className="text-lg font-semibold text-[#B97B41] mb-4">
                            {editingPromo ? "Edit Promotion" : "New Promotion"}
                        </h3>

                        <input
                            type="number"
                            className="w-full p-2 border border-gray-300 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-[#B97B41]"
                            placeholder="Discount %"
                            value={formData.discount}
                            onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                        />

                        <input
                            type="date"
                            className="w-full p-2 border border-gray-300 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-[#B97B41]"
                            value={formData.startDate}
                            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                        />

                        <input
                            type="date"
                            className="w-full p-2 border border-gray-300 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-[#B97B41]"
                            value={formData.expiryDate}
                            onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                        />

                        <input
                            type="text"
                            className="w-full p-2 border border-gray-300 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-[#B97B41]"
                            placeholder="Applicable Products"
                            value={formData.products}
                            onChange={(e) => setFormData({ ...formData, products: e.target.value })}
                        />

                        <select
                            className="w-full p-2 border border-gray-300 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-[#B97B41]"
                            value={formData.status}
                            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        >
                            <option value="ACTIVE">Active</option>
                            <option value="INACTIVE">Inactive</option>
                        </select>

                        <div className="flex justify-between mt-4">
                            <button
                                className="bg-[#B97B41] text-white px-4 py-2 rounded-lg hover:bg-[#C7995C] transition-all duration-300 cursor-pointer"
                                onClick={handleSave}
                            >
                                Save
                            </button>
                            <button
                                className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-all duration-300 cursor-pointer"
                                onClick={() => setModalOpen(false)}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminPromotionsPanel;
