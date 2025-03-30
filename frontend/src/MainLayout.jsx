import { Outlet, useLocation } from "react-router-dom";
import Header from "../src/components/Header/Header.jsx";

const MainLayout = () => {
    const location = useLocation();

    // Define routes where the header should NOT be displayed
    const hideHeaderRoutes = ["/", "/register", "/forget-password","/verify"];

    return (
        <div>
            {/* Show Header only if the current route is NOT in hideHeaderRoutes */}
            {!hideHeaderRoutes.includes(location.pathname) && <Header />}

            {/* Main Content */}
            <div className="">
                <Outlet />
            </div>
        </div>
    );
};

export default MainLayout;
