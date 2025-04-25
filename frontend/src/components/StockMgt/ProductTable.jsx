import React, {useEffect, useState} from 'react';
import EditProductModal from './EditProductModal';
import { Trash2, Pencil } from 'lucide-react';

const ProductTable = ({ products, fetchProducts, setPage, page, totalPages }) => {
    const [selectedProduct, setSelectedProduct] = useState(null);

    useEffect(() => {
        console.log(products);
    }, []);

    const handleDelete = async (id) => {
        if (confirm('Are you sure you want to delete this product?')) {
            try {
                await fetch(`http://localhost:8080/api/admin/products/${id}`, {
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('accessToken')}`
                    }
                });
                fetchProducts();
            } catch (err) {
                console.error('Failed to delete product:', err);
            }
        }
    };

    return (
        <div className="bg-white shadow rounded-xl p-4 mt-4">
            <table className="min-w-full table-auto">
                <thead>
                <tr className="bg-blue-100 text-left">
                    <th className="p-2">Name</th>
                    <th className="p-2">Author</th>
                    <th className="p-2">Price</th>
                    <th className="p-2">Stock</th>
                    <th className="p-2">Category</th>
                    <th className="p-2">Actions</th>
                </tr>
                </thead>
                <tbody>
                {products?.map((product) => (
                    <tr key={product.id} className="border-t">
                        <td className="p-2">{product.name}</td>
                        <td className="p-2">{product.author}</td>
                        <td className="p-2">${product.price.toFixed(2)}</td>
                        <td className="p-2">{product.stock}</td>
                        <td className="p-2">{product.category?.name}</td>
                        <td className="p-2 flex gap-2">
                            <button
                                onClick={() => setSelectedProduct(product)}
                                className="text-blue-500 hover:text-blue-700"
                            >
                                <Pencil size={18} />
                            </button>
                            <button
                                onClick={() => handleDelete(product.id)}
                                className="text-red-500 hover:text-red-700"
                            >
                                <Trash2 size={18} />
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            {/* Pagination */}
            <div className="flex justify-between items-center mt-4">
                <button
                    onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
                    className="bg-blue-500 text-white px-4 py-1 rounded disabled:opacity-50"
                    disabled={page === 0}
                >
                    Prev
                </button>
                <span>Page {page + 1} of {totalPages}</span>
                <button
                    onClick={() => setPage((prev) => Math.min(prev + 1, totalPages - 1))}
                    className="bg-blue-500 text-white px-4 py-1 rounded disabled:opacity-50"
                    disabled={page >= totalPages - 1}
                >
                    Next
                </button>
            </div>

            {/* Edit Modal */}
            {selectedProduct && (
                <EditProductModal
                    product={selectedProduct}
                    closeModal={() => setSelectedProduct(null)}
                    refresh={fetchProducts}
                />
            )}
        </div>
    );
};

export default ProductTable;
