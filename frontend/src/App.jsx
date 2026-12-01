import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Homepage";
import Login from "./pages/Loginpage";
import Register from "./pages/Registerpage";
import ListingDetails from "./pages/listdetails";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route
                    path="/listings/:id"
                    element={<ListingDetails />}
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;