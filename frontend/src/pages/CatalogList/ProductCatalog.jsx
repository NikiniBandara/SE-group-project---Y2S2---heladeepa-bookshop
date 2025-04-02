import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "./ProductCard.jsx";
import CategorySidebar from "../../components/Category/CategorySidebar.jsx";
import CategoryDropdown from "../../components/Category/CategoryDropdown.jsx";
import SearchBar from "../../components/SearchBar/SearchBar.jsx";
import {jwtDecode} from "jwt-decode";
import {useNavigate} from "react-router-dom";
import FilterSidebar from "../../components/Filter/FilterSidebar.jsx";

const ProductCatalog = () => {
    const [products, setProducts] = useState([]);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [isFilterSidebarOpen, setIsFilterSidebarOpen] = useState(false);
    const accessToken = localStorage.getItem("accessToken");
    const userEmail = jwtDecode (accessToken).sub;
    const navigate = useNavigate();

    const fetchProducts = async (pageNum, categoryId = null) => {
        try {
            let url = `http://localhost:8080/api/products?page=${pageNum}&size=10`;
            if (categoryId) {
                url = `http://localhost:8080/api/products/categories/${categoryId}`;
            }

            const res = await axios.get(url, {
                headers: { Authorization: `Bearer ${accessToken}` },
            });

            setProducts(res.data.content || res.data);
            setTotalPages(res.data.totalPages || 1);
        } catch (err) {
            console.error("Error fetching products", err);
        }
    };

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

    const fetchCategories = async () => {
        try {
            const res = await axios.get("http://localhost:8080/api/products/categories", {
                headers: { Authorization: `Bearer ${accessToken}` },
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

        <div className="min-h-screen bg-[#F5E6CA] p-6">

            <SearchBar />


            <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-[#5D4037]">
                    {selectedCategory
                        ? `Category: ${categories.find((cat) => cat.id === selectedCategory)?.name}`
                        : "Explore Our Collection"}
                </h2>
                <div className="flex space-x-4 mt-4 sm:mt-0">
                    <button
                        onClick={() => setIsSidebarOpen(true)}
                        className="hidden sm:block bg-[#8D6E63] text-white px-4 py-2 rounded-lg shadow-md hover:bg-[#5D4037] transition"
                    >
                        Browse Categories
                    </button>
                    <button
                    onClick={() => setIsFilterSidebarOpen(true)}
                    className="bg-[#8D6E63] text-white px-4 py-2 rounded-lg shadow-md hover:bg-[#5D4037] transition"
                >
                    Filters
                </button>
                </div>
            </div>

            {/* Mobile Dropdown */}
            <div className="sm:hidden text-right mb-4">
                <span
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="text-[#8D6E63] font-semibold cursor-pointer"
                >
                    Categories ▼
                </span>
            </div>
            <FilterSidebar
                isOpen={isFilterSidebarOpen}
                setIsOpen={setIsFilterSidebarOpen}
                setProducts={setProducts}
                setTotalPages={setTotalPages}
                />

            {/* Sidebar for Desktop */}
            <CategorySidebar
                isOpen={isSidebarOpen}
                setIsOpen={setIsSidebarOpen}
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={handleCategorySelect}
            />

            {/* Dropdown for Mobile */}
            <CategoryDropdown
                isOpen={isDropdownOpen}
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={handleCategorySelect}
            />

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                    <div className="cursor-pointer"
                         key={product.id}
                    // onClick={()=>navigate(`/products/${product.id}`)}>
                        >
                    <ProductCard key={product.id} product={product} addToCart={addToCart} email={userEmail} />
                    </div>
                ))}
            </div>

            {/* Pagination */}
            {!selectedCategory && (
                <div className="mt-8 flex justify-center gap-2">
                    {[...Array(totalPages).keys()].map((p) => (
                        <button
                            key={p}
                            onClick={() => setPage(p)}
                            className={`px-4 py-2 rounded-lg font-semibold transition ${
                                p === page
                                    ? "bg-[#8D6E63] text-white shadow-md"
                                    : "bg-[#D7CCC8] hover:bg-[#BCAAA4] text-[#5D4037]"
                            }`}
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