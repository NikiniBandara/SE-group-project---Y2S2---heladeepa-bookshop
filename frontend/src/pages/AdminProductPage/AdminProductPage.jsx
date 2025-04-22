import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductTable from '../../../components/StockMgt/ProductTable.jsx';
import FilterBar from '../../../components/StockMgt/FilterBar.jsx';


const AdminProductPage = () => {
    const [products, setProducts] = useState([]);
    const [filters, setFilters] = useState({ name: '', categoryId: '', maxStock: '' });
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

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
            setTotalPages(res.data.totalPages);
        } catch (error) {
            console.error('Failed to fetch products', error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [page, filters]);

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-4">Admin Product Management</h1>
            <FilterBar filters={filters} setFilters={setFilters} />
            <ProductTable
                products={products}
                fetchProducts={fetchProducts}
                setPage={setPage}
                page={page}
                totalPages={totalPages}
            />
        </div>
    );
};

export default AdminProductPage;
