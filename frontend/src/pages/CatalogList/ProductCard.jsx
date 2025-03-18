import React from 'react';

const ProductCard = ({ product }) => (
    <div className="rounded-xl shadow-md p-4 bg-white">
        <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover rounded-lg" />
        <h3 className="text-lg font-semibold mt-2">{product.name}</h3>
        <p className="text-sm text-gray-600">{product.description}</p>
        <p className="mt-1 text-blue-700 font-medium">Price: Rs. {product.price.toFixed(2)}</p>
        <p className={`text-sm mt-1 ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
        </p>
    </div>
);
export default ProductCard;