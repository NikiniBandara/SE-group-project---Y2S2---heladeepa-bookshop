import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import ForgetPasswordFlow from "../pages/ForgetPassowrd/ForgetPasswordFlow.jsx";
import RegisterScreen from "../pages/Registration/RegisterScreen.jsx";
import ProductCatalog from "../pages/CatalogList/ProductCatalog.jsx";
import VerifyScreen from "../pages/Registration/VerifyScreen.jsx"; // ✅ Import VerifyScreen
import Login from "../pages/Login/Login.jsx";
import Test from "../components/Test.jsx";
import Cart from "../pages/Cart/Cart.jsx";
import MainLayout from "../MainLayout.jsx";
import AdminPromotionsPanel from "../pages/AdminPanel/AdminPromotionsPanel.jsx"; // ✅ Import Admin Panel
import ProductDetail from "../pages/ProductDetails/ProductDetails.jsx";
import Wishlist from "../pages/Wishlist/Wishlist.jsx";
import PayHerePaymentForm from "../components/PayHere/PayHerePaymentForm.jsx";
import PaymentReturn from "../components/PayHere/PaymentReturn.jsx";
import PaymentCancel from "../components/PayHere/PaymentCancel.jsx";
import PaymentStatusPage from "../components/PayHere/PaymentStatusPage.jsx";
import AdminBookUpload from "../pages/AdminPanel/AdminBookUpload.jsx";
import UserProfile from "../pages/UserProfile/UserProfile.jsx";
import AdminProductPage from "../pages/AdminPanel/AdminProductPage.jsx";
import AdminDashboard from "../pages/AdminPanel/AdminDashboard.jsx";
import OrderManagementDashboard from "../pages/AdminPanel/OrderManagementDashboard.jsx";

import CustomerBooklistPanel from "../pages/Booklist/CustomerBooklistPanel.jsx";
import AdminBooklistPanel from "../pages/Booklist/AdminBooklistPanel.jsx";
import ManualSalesPage from "../pages/ManualSales/ManualSalesPage.jsx";
import AdminUserManagement from "../pages/AdminPanel/AdminUserManagement.jsx";
import PreOrdersPage from "../pages/PreOrders/PreOrdersPage.jsx";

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
                    <Route path="/checkout" element={<PayHerePaymentForm/>} />
                    <Route path="/status" element={<PaymentStatusPage />} />
                    <Route path="/cancel" element={<PaymentCancel/>} />
                    <Route path="/upload/books" element={<AdminBookUpload />} />
                    <Route path="/profile" element={<UserProfile/>} />
                    <Route path="/admin/profile" element={<UserProfile/>} />
                    <Route path="/edit-product" element={<AdminProductPage />} />
                    <Route path="/admin/dashboard" element={<AdminDashboard />} />

                    <Route path="/admin/orders" element={<OrderManagementDashboard/>} />

                    <Route path="/booklist" element={<CustomerBooklistPanel />} />
                    <Route path="/admin/booklist" element={<AdminBooklistPanel />} />
                    <Route path="/manual-sales" element={<ManualSalesPage />} />
                    <Route path="/admin/users" element={<AdminUserManagement/>} />
                    <Route path="/preorders" element={<PreOrdersPage />} />
                </Route>
            </Routes>
        </Router>
    );
};

export default AppRoutes;

