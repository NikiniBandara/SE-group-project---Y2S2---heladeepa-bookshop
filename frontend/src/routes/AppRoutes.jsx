import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import ForgetPasswordFlow from "../pages/ForgetPassowrd/ForgetPasswordFlow.jsx";
import RegisterScreen from "../pages/Registration/RegisterScreen.jsx";
import ProductCatalog from "../pages/CatalogList/ProductCatalog.jsx";
import VerifyScreen from "../pages/Registration/VerifyScreen.jsx"; // ✅ Import VerifyScreen
import Login from "../pages/Login/Login.jsx";
import Test from "../components/Test.jsx";
import Cart from "../pages/Cart/Cart.jsx";
import MainLayout from "../MainLayout.jsx";
import AdminPromotionsPanel from "../pages/Promotions/AdminPromotionsPanel.jsx"; // ✅ Import Admin Panel
import ProductDetail from "../pages/ProductDetails/ProductDetails.jsx";
import Wishlist from "../pages/Wishlist/Wishlist.jsx";


const AppRoutes = () => {
    return (
        <Router>
            <Routes>
                <Route path="/forget-password" element={<ForgetPasswordFlow />} />
                <Route path="/register" element={<RegisterScreen />} />
                <Route path="/" element={<Login />} />
                <Route path="/verify" element={<VerifyScreen />} />

                <Route element={<MainLayout />}>
                    <Route path="/products" element={<ProductCatalog />} />
                    <Route path="/test" element={<Test />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/promotions" element={<AdminPromotionsPanel />} />
                    <Route path="/products/:id" element={<ProductDetail/>}/>
                    <Route path="/wishlist" element={<Wishlist />} />
                </Route>
            </Routes>
        </Router>
    );
};

export default AppRoutes;
