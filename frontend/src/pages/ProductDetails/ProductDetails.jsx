import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";



import ProductCard from "../CatalogList/ProductCard.jsx";
import {jwtDecode} from "jwt-decode";
import WishlistHeart from "../../components/Buttons/WishlistHeart.jsx";
import NotifyMeButton from "../../components/Buttons/NotifyMeButton.jsx";



const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [allProducts, setAllProducts] = useState([]); // For storing all products
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    const token = localStorage.getItem("accessToken");
    const userEmail = jwtDecode(token).sub;

        const addToCart = async (productId) => {
            try {
                await axios.post("http://localhost:8080/api/cart/add", null, {
                    params: { productId, quantity: 1, email:userEmail },
                    headers: {
                        "Authorization": "Bearer " + localStorage.getItem("accessToken"),
                    }
                });
                alert("Successfully added to cart");
            } catch (err) {
                console.error("Error adding to cart", err);
            }
        };


    useEffect(() => {
        axios.get(`http://localhost:8080/api/products/${id}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
            },
        })
            .then(response => {
                setProduct(response.data);
                setLoading(false);
            })
            .catch(err => {
                setError("Failed to load product details.");
                setLoading(false);
            });

        // Fetch all products (instead of filtering by category)
        axios.get("http://localhost:8080/api/products", {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
            }
        })
            .then(response => {
                setAllProducts(response.data.content);
            })
            .catch(err => {
                console.error("Failed to load all products", err);
            });
    }, [id]);

    if (loading) return <div className="text-center py-10 text-gray-500">Loading...</div>;
    if (error) return <div className="text-center py-10 text-red-500">{error}</div>;

    return (
        <div className=" mx-auto px-4 md:px-8 lg:px-16 py-12 bg-[#F5E6CA]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Product Image */}
                <div className="bg-white rounded-lg shadow-lg p-4">
                    <img src={product.imageUrl} alt={product.name} className="w-full h-96 object-cover rounded-lg" />
                </div>

                {/* Product Details */}
                <div className="space-y-6">
                    <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>
                    <p className="text-gray-600 text-lg">{product.description}</p>
                    <p className="text-2xl font-semibold text-[#D4A373]">Rs. {product.price.toFixed(2)}</p>

                    {/* Stock Indicator */}
                    <p className={`text-lg font-medium ${product.stock > 0 ? "text-green-600" : "text-red-600"}`}>
                        {product.stock > 0 ? "In Stock" : "Out of Stock"}
                    </p>

                    {/* Action Buttons */}
<div className="flex space-x-4 items-center">
                        <button
                            className="bg-[#8D6E63] text-white px-6 py-3 rounded-lg hover:bg-[#5D4037] transition"
                            disabled={product.stock === 0}
                            onClick={() => addToCart(product.id)}
                        >
                            {product.stock > 0 ? "Add to Cart" : "Sold Out"}
                        </button>

                        <WishlistHeart productId={product.id} email={userEmail} />

                        {product.stock === 0 && (
                            <NotifyMeButton productId={product.id} email={userEmail}/>
                        )}
                    </div>
                            <button
                                className="bg-[#8D6E63] text-white px-6 py-3 rounded-lg hover:bg-[#5D4037] transition w-full md:w-auto"
                                disabled={product.stock === 0}
                                onClick={() => addToCart(product.id)}
                            >
                                {product.stock > 0 ? "Add to Cart" : "Sold Out"}
                            </button>

                            {product.stock === 0 && (
                                <div className="w-full md:w-auto">
                                    <NotifyMeButton productId={product.id} email={userEmail}/>
                                </div>
                            )}
                        </div>
                        <div className="flex justify-start">
                            <WishlistHeart productId={product.id} email={userEmail} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Discover More Items Section */}
            <div className="mt-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Discover More Items</h2>
                <div className="flex overflow-x-auto space-x-4 py-4">
                    {allProducts.map(product => (
                        <div key={product.id} className="flex-shrink-0 w-64">
                            <Link to={`/products/${product.id}`}>
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    addToCart={addToCart}
                                    email={product.email}
                                />
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
