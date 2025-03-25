import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "./ProductCard.jsx";
import CategorySidebar from "../../components/Category/CategorySidebar.jsx";
import CategoryDropdown from "../../components/Category/CategoryDropdown.jsx";
import SearchBar from "../../components/SearchBar/SearchBar.jsx";

const ProductCatalog = () => {
    const [products, setProducts] = useState([]);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const accessToken = localStorage.getItem("accessToken");


    const fetchProducts = async (pageNum, categoryId = null) => {
        try {
            let url = `http://localhost:8080/api/products?page=${pageNum}&size=10`;
            if (categoryId) {
                url = `http://localhost:8080/api/products/categories/${categoryId}`;
            }


            const res = await axios.get(url,{
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            });
            setProducts(res.data.content || res.data);
            setTotalPages(res.data.totalPages || 1);
        } catch (err) {
            console.error("Error fetching products", err);
        }
    };

    const fetchCategories = async () => {
        try {
            const res = await axios.get("http://localhost:8080/api/products/categories",
                {
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                    }
                });
            setCategories(res.data);
        } catch (err) {
            console.error("Error fetching categories", err);
        }
    };

    useEffect(() => {
        fetchProducts(page);
        fetchCategories();
    }, [page]);

    const handleCategorySelect = (categoryId) => {
        if (selectedCategory === categoryId) {
            setSelectedCategory(null);
            fetchProducts(0);
        } else {
            setSelectedCategory(categoryId);
            fetchProducts(0, categoryId);
        }
        setIsSidebarOpen(false);
        setIsDropdownOpen(false);
    };

    return (
        <div className="p-6">
            <SearchBar/>
            {/* Mobile title (always visible) */}
            <h2 className="text-2xl font-bold sm:hidden mb-4">
                {selectedCategory ? `Category: ${categories.find(cat => cat.id === selectedCategory)?.name}` : "Product Catalog"}
            </h2>

            {/* Desktop title and Categories button */}
            <div className="hidden sm:flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">
                    {selectedCategory ? `Category: ${categories.find(cat => cat.id === selectedCategory)?.name}` : "Product Catalog"}
                </h2>
                <button
                    onClick={() => setIsSidebarOpen(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-md"
                >
                    Categories
                </button>
            </div>

            {/* Mobile dropdown text (aligned to the right) */}
            <div className="sm:hidden text-right mb-4">
                <span
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="text-blue-600 cursor-pointer font-semibold"
                >
                    Categories ▼
                </span>
            </div>

            {/* Sidebar (for large screens) */}
            <CategorySidebar
                isOpen={isSidebarOpen}
                setIsOpen={setIsSidebarOpen}
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={handleCategorySelect}
            />

            {/* Dropdown (for mobile screens) */}
            <CategoryDropdown
                isOpen={isDropdownOpen}
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={handleCategorySelect}
            />

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {/* Pagination - Only show when no category is selected */}
            {!selectedCategory && (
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
            )}
        </div>
    );
};

export default ProductCatalog;
