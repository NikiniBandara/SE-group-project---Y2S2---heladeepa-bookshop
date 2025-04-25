import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductTable from '../../components/StockMgt/ProductTable.jsx';
import FilterBar from '../../components/StockMgt/FilterBar.jsx';

const AdminProductPage = () => {
    const [products, setProducts] = useState([]);
    const [filters, setFilters] = useState({ name: '', categoryId: '', maxStock: '' });
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newProduct, setNewProduct] = useState({
        name: '',
        description: '',
        imageUrl: '',
        price: '',
        stock: '',
        author: '',
        publisher: '',
        categoryId: ''
    });

    const fetchProducts = async () => {
        try {
            let url = `http://localhost:8080/api/products?page=${page}`;
            if (filters.name) url = `http://localhost:8080/api/admin/products/search?name=${filters.name}&page=${page}`;
            else if (filters.categoryId) url = `http://localhost:8080/api/admin/products/category?categoryId=${filters.categoryId}&page=${page}`;
            else if (filters.maxStock) url = `http://localhost:8080/api/admin/products/stock?maxStock=${filters.maxStock}&page=${page}`;

            const res = await axios.get(url, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('accessToken')}`
                }
            });
            setProducts(res.data.content);
            console.log(res.data.content);
            setTotalPages(res.data.totalPages);
        } catch (error) {
            console.error('Failed to fetch products', error);
        }
    };

    const handleAddProduct = async () => {
        try {
            await axios.post('http://localhost:8080/api/admin/products/add', newProduct, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
                    'Content-Type': 'application/json',
                }
            });
            setIsModalOpen(false);
            fetchProducts();
        } catch (error) {
            console.error('Failed to add product', error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [page, filters]);

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-3xl font-bold">Admin Product Management</h1>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl shadow-md transition duration-300"
                >
                    + Add Product
                </button>
            </div>

            <FilterBar filters={filters} setFilters={setFilters} />

            <ProductTable
                products={products}
                fetchProducts={fetchProducts}
                setPage={setPage}
                page={page}
                totalPages={totalPages}
            />

            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-2xl shadow-2xl w-full max-w-2xl">
                        <h2 className="text-xl font-semibold mb-4">Add New Product</h2>
                        <div className="grid grid-cols-2 gap-4">
                            {['name', 'description', 'imageUrl', 'price', 'stock', 'author', 'publisher', 'categoryId'].map((field) => (
                                <input
                                    key={field}
                                    type={field === 'price' || field === 'stock' || field === 'categoryId' ? 'number' : 'text'}
                                    placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                                    value={newProduct[field]}
                                    onChange={(e) => setNewProduct({ ...newProduct, [field]: e.target.value })}
                                    className="border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            ))}
                        </div>
                        <div className="flex justify-end mt-6 gap-4">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleAddProduct}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                            >
                                Save Product
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminProductPage;
