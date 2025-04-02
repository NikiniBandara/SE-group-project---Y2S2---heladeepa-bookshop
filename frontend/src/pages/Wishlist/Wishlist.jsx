import React, { useEffect, useState } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { Trash2, ShoppingCart } from 'lucide-react';
import { useNavigate } from "react-router-dom";

const Wishlist = () => {
    const [wishlistItems, setWishlistItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const token = localStorage.getItem("accessToken");
    const userEmail = jwtDecode(token).sub;

    useEffect(() => {
        fetchWishlist();
    }, []);

    const fetchWishlist = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`http://localhost:8080/api/wishlist/${userEmail}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setWishlistItems(response.data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching wishlist items", error);
            setLoading(false);
        }
    };

    const removeFromWishlist = async (productId) => {
        try {
            await axios.delete(`http://localhost:8080/api/wishlist/remove`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                params: { email: userEmail, productId }
            });
            // Update the wishlist after removing the item
            fetchWishlist();
        } catch (error) {
            console.error("Error removing from wishlist", error);
        }
    };

    const clearWishlist = async () => {
        try {
            await axios.delete(`http://localhost:8080/api/wishlist/clear/${userEmail}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            // Update the wishlist after clearing
            fetchWishlist();
        } catch (error) {
            console.error("Error clearing wishlist", error);
        }
    };

    const addToCart = async (productId) => {
        try {
            await axios.post("http://localhost:8080/api/cart/add", null, {
                params: { productId, quantity: 1, email: userEmail },
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            });
            alert("Successfully added to cart");
        } catch (err) {
            console.error("Error adding to cart", err);
        }
    };

    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-[#5D4037]">My Wishlist</h2>
                {wishlistItems.length > 0 && (
                    <button
                        onClick={clearWishlist}
                        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition flex items-center"
                    >
                        <Trash2 size={18} className="mr-2" />
                        Clear All
                    </button>
                )}
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-40">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#8D6E63]"></div>
                </div>
            ) : wishlistItems.length === 0 ? (
                <div className="text-center py-10">
                    <p className="text-gray-600 mb-4">Your wishlist is empty.</p>
                    <button
                        onClick={() => navigate("/products")}
                        className="bg-[#8D6E63] text-white px-4 py-2 rounded-lg hover:bg-[#5D4037] transition"
                    >
                        Browse Products
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {wishlistItems.map((item) => (
                        <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                            <div className="relative">
                                <img
                                    src={item.product.imageUrl || "/placeholder.svg"}
                                    alt={item.product.name}
                                    className="w-full h-48 object-cover"
                                />
                                <span
                                    className={`absolute top-2 left-2 px-3 py-1 text-xs font-semibold rounded-full ${
                                        item.product.stock > 0
                                            ? "bg-green-100 text-green-700"
                                            : "bg-red-100 text-red-700"
                                    }`}
                                >
                                    {item.product.stock > 0 ? "In Stock" : "Out of Stock"}
                                </span>
                            </div>

                            <div className="p-4">
                                <h3 className="text-lg font-semibold text-[#5D4037] mb-2">{item.product.name}</h3>
                                <p className="text-sm text-gray-600 mb-2 line-clamp-2">{item.product.description}</p>
                                <p className="text-[#D4A373] font-bold text-lg mb-4">Rs. {item.product.price.toFixed(2)}</p>

                                <div className="flex justify-between items-center">
                                    <button
                                        onClick={() => removeFromWishlist(item.product.id)}
                                        className="text-red-500 hover:text-red-700 flex items-center"
                                    >
                                        <Trash2 size={18} className="mr-1" />
                                        Remove
                                    </button>

                                    <button
                                        onClick={() => addToCart(item.product.id)}
                                        disabled={item.product.stock === 0}
                                        className={`flex items-center ${
                                            item.product.stock > 0
                                                ? "bg-[#8D6E63] text-white hover:bg-[#5D4037]"
                                                : "bg-gray-300 text-gray-500 cursor-not-allowed"
                                        } px-4 py-2 rounded-lg transition`}
                                    >
                                        <ShoppingCart size={18} className="mr-2" />
                                        {item.product.stock > 0 ? "Add to Cart" : "Out of Stock"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Wishlist;