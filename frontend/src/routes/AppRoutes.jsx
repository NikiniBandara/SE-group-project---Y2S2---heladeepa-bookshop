import {BrowserRouter as Router , Route , Routes} from "react-router-dom";
import ForgetPasswordFlow from "../pages/ForgetPassowrd/ForgetPasswordFlow.jsx";
import RegisterScreen from "../pages/Registration/RegisterScreen.jsx";

const AppRoutes = () => {
    return (
        <Router>
            <Routes>
                <Route path="/forget-password" element={<ForgetPasswordFlow/>}/>
                <Route path="/register" element={<RegisterScreen/>}/>
            </Routes>
        </Router>
    )
}
export default AppRoutes;