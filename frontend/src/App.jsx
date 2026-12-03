import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/navigationbar";

import Home from "./pages/Homepage";
import Login from "./pages/Loginpage";
import Register from "./pages/Registerpage";
import ListingDetails from "./pages/listdetails";

function App() {
    return (
        <BrowserRouter>

            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/listing/:id" element={<ListingDetails />} />
            </Routes>

        </BrowserRouter>
    );
}

export default App;