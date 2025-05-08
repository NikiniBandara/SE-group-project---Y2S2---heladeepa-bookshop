import { Outlet, useLocation } from "react-router-dom";
import AdminSidebar from "../src/components/Sidebar/AdminSidebar.jsx";
import CustomerSidebar from "../src/components/Sidebar/CustomerSidebar.jsx";
import { jwtDecode } from "jwt-decode";
import { useState } from "react";

const MainLayout = () => {
    const location = useLocation();
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const hideHeaderRoutes = ["/", "/register", "/forget-password", "/verify"];

    const accessToken = localStorage.getItem("accessToken");
    let role = null;

    if (accessToken) {
        try {
            const decoded = jwtDecode(accessToken);
            role = decoded.role;
        } catch (err) {
            console.error("Error decoding token", err);
        }
    }

    const isAdminRoute = location.pathname.startsWith("/admin") || 
                        location.pathname === "/upload/books" ||
                        location.pathname === "/edit-product" ||
                        location.pathname === "/promotions" ||
                        location.pathname === "/manual-sales" ||
                        location.pathname === "/admin/profile";

    return (
        <div className="min-h-screen bg-gray-50">
            {!hideHeaderRoutes.includes(location.pathname) && (
                role === "[ADMIN]" && isAdminRoute ? (
                    <div className="flex">
                        <AdminSidebar 
                            isCollapsed={isSidebarCollapsed} 
                            onToggleCollapse={setIsSidebarCollapsed}
                        />
                        <div className={`flex-1 transition-all duration-300 ${
                            isSidebarCollapsed ? "ml-20" : "ml-64"
                        }`}>
                            <Outlet />
                        </div>
                    </div>
                ) : (
                    <div className="flex">
                        <CustomerSidebar 
                            isCollapsed={isSidebarCollapsed} 
                            onToggleCollapse={setIsSidebarCollapsed}
                        />
                        <div className={`flex-1 transition-all duration-300 ${
                            isSidebarCollapsed ? "ml-20" : "ml-64"
                        }`}>
                            <Outlet />
                        </div>
                    </div>
                )
            )}
        </div>
    );
};

export default MainLayout;
