import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    Menu,
    X,
    User,
    LogOut,
    UserCircle,
    PackagePlus,
    BookOpenCheck,
    ClipboardList,
    LayoutDashboard
} from "lucide-react";
import { UploadCloud, Tag } from "lucide-react";
import { jwtDecode } from "jwt-decode";

const AdminHeader = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [username, setUsername] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const accessToken = localStorage.getItem("accessToken");
        if (accessToken) {
            try {
                const decoded = jwtDecode(accessToken);
                setUsername(decoded.name);
            } catch (error) {
                console.error("Error decoding token", error);
            }
        }
    }, []);



    return (
        <header className="bg-gradient-to-r from-[#5D4037] to-[#8D6E63] text-white shadow-md p-4 px-6 sticky top-0 z-50">
            <div className="flex justify-between items-center">
                {/* Logo */}
                <Link to="/products" className="text-3xl font-bold tracking-wide hover:opacity-90 transition">
                    Admin
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex space-x-8 text-base font-medium">
                    <Link
                        to="/admin/dashboard"
                        className="flex items-center space-x-2 hover:text-[#D7CCC8] transition duration-200"
                    >
                        <LayoutDashboard size={18} />
                        <span>Dashboard</span>
                    </Link>
                    <Link
                        to="/upload/books"
                        title="Upload new books to the store as bulk"
                        className="flex items-center space-x-2 hover:text-[#D7CCC8] transition duration-200"
                    >
                        <UploadCloud size={18} />
                        <span>Upload</span>
                    </Link>
                    <Link
                        to="/edit-product"
                        title="Edit or remove existing products"
                        className="flex items-center space-x-2 hover:text-[#D7CCC8] transition duration-200"
                    >
                        <BookOpenCheck size={18} />
                        <span>Products</span>
                    </Link>


                    <Link
                                            to="/admin/orders"
                                            title="View and manage customer orders"
                                            className="flex items-center space-x-2 hover:text-[#D7CCC8] transition duration-200"
                                        >
                                            <ClipboardList size={18} />
                                            <span>Orders</span>
                                        </Link>



                    <Link
                        to="/promotions"
                        title="Manage book discounts and offers"
                        className="flex items-center space-x-2 hover:text-[#D7CCC8] transition duration-200"
                    >
                        <Tag size={18} />
                        <span>Promotions</span>
                    </Link>
                </nav>



                {/* User + Mobile Menu */}
                <div className="flex items-center space-x-4">
                    <div className="relative">
                        <button
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className="flex items-center focus:outline-none"
                        >
                            <User size={30} className="hover:opacity-80 transition cursor-pointer" />
                        </button>

                        {/* Dropdown */}
                        {isDropdownOpen && (
                            <div className="absolute right-0 mt-4 w-72 backdrop-blur-md bg-white/90 text-[#5D4037] rounded-xl shadow-2xl overflow-hidden z-50 border border-gray-200">
                                {/* Header */}
                                <div className="flex items-center space-x-3 px-6 py-4 bg-[#D7CCC8] text-[#4E342E] font-semibold text-lg">
                                    <UserCircle size={30} />
                                    <span>Hello, {username}</span>
                                </div>
                                <hr className="border-gray-300" />

                                {/* Links */}
                                <Link
                                    to="/edit-product"
                                    className="flex items-center px-6 py-3 hover:bg-[#FBE9E7] transition space-x-3 text-base"
                                    onClick={() => setIsDropdownOpen(false)}
                                >
                                    <BookOpenCheck size={22} />
                                    <span>Manage Products</span>
                                </Link>

                                <Link
                                    to="/promotions"
                                    className="flex items-center px-6 py-3 hover:bg-[#FBE9E7] transition space-x-3 text-base"
                                    onClick={() => setIsDropdownOpen(false)}
                                >
                                    <PackagePlus size={22} />
                                    <span>Promotions</span>
                                </Link>


                                <Link
                                    to="/admin/orders"
                                    className="flex items-center px-6 py-3 hover:bg-[#FBE9E7] transition space-x-3 text-base"
                                    onClick={() => setIsDropdownOpen(false)}
                                >
                                <ClipboardList size={22} />
                                <span>Orders</span>
                                </Link>

                                <Link
                                   to="/admin/booklist"
                                   className="flex items-center px-6 py-3 hover:bg-[#FBE9E7] transition space-x-3 text-base"
                                   onClick={() => setIsDropdownOpen(false)}
                                >
                                   <ClipboardList size={22} />
                                   <span>Uploaded Booklists</span>
                                </Link>



                                <hr className="border-gray-300" />

                                <button
                                    onClick={() => {
                                        localStorage.removeItem("accessToken");
                                        setIsDropdownOpen(false);
                                        navigate("/");
                                    }}
                                    className="flex items-center w-full px-6 py-3 hover:bg-[#EFEBE9] transition space-x-3 text-base text-left"
                                >
                                    <LogOut size={22} />
                                    <span>Logout</span>
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Mobile Toggle */}
                    <button className="md:hidden focus:outline-none" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X size={30} /> : <Menu size={30} />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            {isMenuOpen && (
                <nav className="md:hidden mt-4 bg-[#4E342E] rounded-xl shadow-md divide-y divide-[#6D4C41]">
                    <Link to="/upload/books" className="block py-3 px-4 text-[#FFCCBC] hover:bg-[#6D4C41]">Upload Books</Link>
                    <Link to="/edit-product" className="block py-3 px-4 text-[#FFCCBC] hover:bg-[#6D4C41]">Manage Products</Link>
                    <Link to="/promotions" className="block py-3 px-4 text-[#FFCCBC] hover:bg-[#6D4C41]">Promotions</Link>
                    <Link to="/admin/orders" className="block py-3 px-4 text-[#FFCCBC] hover:bg-[#6D4C41]">Orders</Link>
                    <Link to="/admin/booklist" className="block py-3 px-4 text-[#FFCCBC] hover:bg-[#6D4C41]">Uploaded Booklists</Link>

                </nav>
            )}
        </header>
    );
};

export default AdminHeader;
