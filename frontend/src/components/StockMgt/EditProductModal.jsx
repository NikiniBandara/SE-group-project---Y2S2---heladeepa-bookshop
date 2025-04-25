import React, { useState } from 'react';

const EditProductModal = ({ product, closeModal, refresh }) => {
    const [form, setForm] = useState({ ...product });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await fetch(`http://localhost:8080/api/admin/products/${product.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${localStorage.getItem('accessToken')}`
                },
                body: JSON.stringify(form)
            });
            refresh();
            closeModal();
        } catch (err) {
            console.error('Failed to update product:', err);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10">
            <div className="bg-white p-6 rounded-lg w-full max-w-lg shadow-xl">
                <h2 className="text-xl font-semibold mb-4">Edit Product</h2>
                <form onSubmit={handleSubmit} className="grid gap-3">
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Product Name"
                        className="border p-2 rounded"
                    />
                    <input
                        type="text"
                        name="author"
                        value={form.author}
                        onChange={handleChange}
                        placeholder="Author"
                        className="border p-2 rounded"
                    />
                    <input
                        type="number"
                        name="price"
                        value={form.price}
                        onChange={handleChange}
                        placeholder="Price"
                        className="border p-2 rounded"
                    />
                    <input
                        type="number"
                        name="stock"
                        value={form.stock}
                        onChange={handleChange}
                        placeholder="Stock"
                        className="border p-2 rounded"
                    />
                    <input
                        type="text"
                        name="imgUrl"
                        value={form.imgUrl}
                        onChange={handleChange}
                        placeholder="Image URL"
                        className="border p-2 rounded"
                    />
                    <input
                        type="number"
                        name="categoryId"
                        value={form.categoryId}
                        onChange={handleChange}
                        placeholder="Category ID"
                        className="border p-2 rounded"
                    />

                    <div className="flex justify-between mt-4">
                        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
                            Save
                        </button>
                        <button type="button" onClick={closeModal} className="text-gray-600 hover:text-red-500">
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditProductModal;
