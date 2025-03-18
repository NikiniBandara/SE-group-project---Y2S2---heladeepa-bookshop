import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "./ProductCard";

const ProductCatalog = () => {
    const [products, setProducts] = useState([]);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(1);

    const fetchProducts = async (pageNum) => {
        try {
            const res = await axios.get(`http://localhost:8080/api/products?page=${pageNum}&size=10`);
            setProducts(res.data.content);
            setTotalPages(res.data.totalPages);
        } catch (err) {
            console.error("Error fetching products", err);
        }
    };

    useEffect(() => {
        fetchProducts(page);
    }, [page]);

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Product Catalog</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {/* Pagination */}
            <div className="mt-6 flex justify-center gap-2">
                {[...Array(totalPages).keys()].map((p) => (
                    <button
                        key={p}
                        onClick={() => setPage(p)}
                        className={`px-4 py-2 rounded-lg ${p === page ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
                    >
                        {p + 1}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default ProductCatalog;