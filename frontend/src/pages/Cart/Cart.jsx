import React, { useEffect, useState } from "react";
import axios from "axios";
import {jwtDecode} from "jwt-decode";

const Cart = () => {
    const [cartItems, setCartItems] = useState([]);
    const [total, setTotal] = useState(0);
    const shippingCost = 50; // Flat shipping fee
    const userEmail = jwtDecode(localStorage.getItem("accessToken")).sub;

    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {
        try {
            const res = await axios.get(`http://localhost:8080/api/cart/${userEmail}`,{
                headers: {
                    "Authorization": "Bearer " + localStorage.getItem("accessToken"),
                }
            });
            setCartItems(res.data);
            calculateTotal(res.data);
        } catch (err) {
            console.error("Error fetching cart items", err);
        }
    };



    const updateQuantity = async (cartItemId, quantity) => {
        if (quantity < 1) return;
        try {
            await axios.put(`http://localhost:8080/api/cart/update/${cartItemId}`, null, {
                params: { quantity },
                headers: {
                    "Authorization": "Bearer " + localStorage.getItem("accessToken"),
                }
            });
            fetchCart();
        } catch (err) {
            console.error("Error updating cart item", err);
        }
    };

    const removeFromCart = async (cartItemId) => {
        try {
            await axios.delete(`http://localhost:8080/api/cart/remove/${cartItemId}`,{
                headers: {
                    "Authorization": "Bearer " + localStorage.getItem("accessToken"),
                }
            });
            fetchCart();
        } catch (err) {
            console.error("Error removing cart item", err);
        }
    };

    const calculateTotal = (items) => {
        const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
        setTotal(subtotal);
    };

    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Shopping Cart</h2>
            {cartItems.length === 0 ? (
                <p className="text-gray-600">Your cart is empty.</p>
            ) : (
                <>
                    <ul className="bg-white shadow-md rounded-lg p-4">
                        {cartItems.map((item) => (
                            <li key={item.id} className="flex justify-between items-center border-b p-4 last:border-none">
                                <div>
                                    <p className="font-semibold text-gray-800">{item.product.name}</p>
                                    <p className="text-gray-600">Price: Rs. {item.product.price.toFixed(2)}</p>
                                    <div className="flex items-center mt-2">
                                        <button className="px-3 py-1 bg-gray-300 rounded-md" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                                        <span className="px-4 text-gray-800 font-medium">{item.quantity}</span>
                                        <button className="px-3 py-1 bg-gray-300 rounded-md" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                    </div>
                                </div>
                                <button className="text-red-600 hover:text-red-800" onClick={() => removeFromCart(item.id)}>Remove</button>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-6 p-4 bg-white shadow-md rounded-lg">
                        <p className="text-lg font-semibold text-gray-800">Subtotal: Rs. {total.toFixed(2)}</p>
                        <p className="text-lg font-semibold text-gray-800">Shipping: Rs. {shippingCost.toFixed(2)}</p>
                        <p className="text-xl font-bold text-gray-900">Total: Rs. {(total + shippingCost).toFixed(2)}</p>
                    </div>
                </>
            )}
        </div>
    );
};

export default Cart;
