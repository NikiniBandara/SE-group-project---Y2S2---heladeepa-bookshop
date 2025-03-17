import {BrowserRouter as Router , Route , Routes} from "react-router-dom";
import ForgetPasswordFlow from "../pages/ForgetPassowrd/ForgetPasswordFlow.jsx";

const AppRoutes = () => {
    return (
        <Router>
            <Routes>
                <Route path="/forget-password" element={<ForgetPasswordFlow/>}/>
            </Routes>
        </Router>
    )
}
export default AppRoutes;