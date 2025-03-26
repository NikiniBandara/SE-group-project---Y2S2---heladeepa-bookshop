import React from "react";

const ProductCard = ({ product }) => (
    <div className="bg-white rounded-xl shadow-lg p-4 transition-transform transform hover:-translate-y-2 hover:shadow-xl">
            {/* Book Cover */}
            <div className="relative">
                    <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-60 object-cover rounded-lg shadow-md"
                    />
                    {/* Stock Badge */}
                    <span className={`absolute top-2 left-2 px-3 py-1 text-xs font-semibold rounded-full ${
                        product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                {product.stock > 0 ? "In Stock" : "Out of Stock"}
            </span>
            </div>

            {/* Book Details */}
            <div className="mt-4">
                    <h3 className="text-lg font-bold text-[#5D4037]">{product.name}</h3>
                    <p className="text-sm text-[#6D4C41] truncate">{product.description}</p>
                    <p className="mt-1 text-[#D4A373] font-semibold text-lg">Rs. {product.price.toFixed(2)}</p>
            </div>

            {/* Action Buttons */}
            <div className="mt-4 flex justify-between items-center">
                    <button
                        className="bg-[#8D6E63] text-white px-4 py-2 rounded-lg hover:bg-[#5D4037] transition"
                        disabled={product.stock === 0}
                    >
                            {product.stock > 0 ? "Add to Cart" : "Sold Out"}
                    </button>
                    <button
                        className="text-[#8D6E63] font-semibold hover:underline"
                    >
                            View Details
                    </button>
            </div>
    </div>
);

export default ProductCard;