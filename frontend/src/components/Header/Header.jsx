import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Menu, X, User, Heart, LogOut, UserCircle } from "lucide-react";
import { jwtDecode } from "jwt-decode";
import axios from "axios";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [cartCount, setCartCount] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        const accessToken = localStorage.getItem("accessToken");
        if (accessToken) {
            try {
                const decoded = jwtDecode(accessToken);
                setUsername(decoded.name);
                setEmail(decoded.sub); // Set email state
            } catch (error) {
                console.error("Error decoding token", error);
            }
        }
    }, []);

    useEffect(() => {
        if (email) {
            fetchCart();
        }
    }, [email]); // Fetch cart only after email is set

    const fetchCart = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/api/cart/${email}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem("accessToken")}` },
            });
            setCartCount(response.data.length);
        } catch (error) {
            console.error("Error fetching cart items", error);
        }
    };

    return (
        <header className="bg-[#8D6E63] text-white p-4 shadow-md w-full px-6 relative z-50">
            <div className="flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="text-2xl font-bold">BookShop</Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex space-x-6">
                    <Link to="/products" className="hover:text-[#D7CCC8]">Home</Link>
                    <Link to="/shop" className="hover:text-[#D7CCC8]">Shop</Link>
                    <Link to="/booklist" className="hover:text-[#D7CCC8]">Booklist Upload</Link>
                    <Link to="/categories" className="hover:text-[#D7CCC8]">Categories</Link>
                    <Link to="/contact" className="hover:text-[#D7CCC8]">Contact</Link>
                </nav>

                {/* Cart, User Icon, and Mobile Menu Button */}
                <div className="flex items-center space-x-6">
                    {/* Cart Icon with Dynamic Count */}
                    <Link to="/cart" className="relative">
                        <ShoppingCart size={24} />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-xs rounded-full px-2">
                                {cartCount}
                            </span>
                        )}
                    </Link>

                    {/* User Icon and Dropdown */}
                    <div className="relative">
                        <button
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className="cursor-pointer flex items-center space-x-2"
                        >
                            <User size={30} className="hover:opacity-80 transition" />
                        </button>

                        {/* Dropdown Menu */}
                        {isDropdownOpen && (
                            <div className="absolute right-0 mt-3 w-64 bg-white text-[#5D4037] shadow-lg rounded-lg overflow-hidden
                                            transform transition duration-200 z-50 border border-gray-200">
                                {/* Greeting */}
                                <div className="px-6 py-4 bg-[#BCAAA4] text-[#5D4037] font-semibold text-lg flex items-center space-x-3">
                                    <UserCircle size={30} />
                                    <span>Hello, {username}</span>
                                </div>

                                {/* Divider */}
                                <hr className="border-gray-300" />

                                {/* Profile */}
                                <Link
                                    to="/profile"
                                    className="flex items-center px-6 py-4 hover:bg-[#D7CCC8] transition space-x-4 text-lg"
                                    onClick={() => setIsDropdownOpen(false)}
                                >
                                    <UserCircle size={24} />
                                    <span>Profile</span>
                                </Link>

                                {/* Wishlist */}
                                <Link
                                    to="/wishlist"
                                    className="flex items-center px-6 py-4 hover:bg-[#D7CCC8] transition space-x-4 text-lg"
                                    onClick={() => setIsDropdownOpen(false)}
                                >
                                    <Heart size={24} />
                                    <span>Wishlist</span>
                                </Link>

                                {/* Divider */}
                                <hr className="border-gray-300" />

                                {/* Logout */}
                                <button
                                    className="flex items-center w-full text-left px-6 py-4 bg-[#D7CCC8] hover:bg-[#BCAAA4] transition space-x-4 text-lg"
                                    onClick={() => {
                                        localStorage.removeItem("accessToken");
                                        setIsDropdownOpen(false);
                                        navigate("/");
                                    }}
                                >
                                    <LogOut size={24} />
                                    <span>Logout</span>
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X size={30} /> : <Menu size={30} />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
                <nav className="md:hidden bg-[#5D4037] text-center py-4 z-50 relative">
                    <Link to="/" className="block py-3 text-[#D7CCC8] hover:bg-[#8D6E63]">Home</Link>
                    <Link to="/shop" className="block py-3 text-[#D7CCC8] hover:bg-[#8D6E63]">Shop</Link>
                    <Link to="/booklist" className="block py-3 text-[#D7CCC8] hover:bg-[#8D6E63]">Booklist Upload</Link>
                    <Link to="/categories" className="block py-3 text-[#D7CCC8] hover:bg-[#8D6E63]">Categories</Link>
                    <Link to="/contact" className="block py-3 text-[#D7CCC8] hover:bg-[#8D6E63]">Contact</Link>
                </nav>
            )}
        </header>
    );
};

export default Header;
