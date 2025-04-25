import { Outlet, useLocation } from "react-router-dom";
import Header from "../src/components/Header/Header.jsx";
import AdminHeader from "../src/components/Header/AdminHeader.jsx";
import { jwtDecode } from "jwt-decode";

const MainLayout = () => {
    const location = useLocation();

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

    return (
        <div>
            {!hideHeaderRoutes.includes(location.pathname) && (
                role === "[ADMIN]" ? <AdminHeader /> : <Header />
            )}

            <div className="">
                <Outlet />
            </div>
        </div>
    );
};

export default MainLayout;
