
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/navigationbar";
import Home from "./pages/Homepage";
import Login from "./pages/Loginpage";
import Register from "./pages/Registerpage";
import ListingDetails from "./pages/listdetails";
import HostDashboard from "./pages/Hostdash";
import ProtectedRoute from "./components/protectroute";
import MyBookings from "./pages/MyBookings";
import WriteReview from "./pages/WriteReview";

function App() {
    const [searchLocation, setSearchLocation] = useState("");

    return (
        <BrowserRouter>
            <Navbar onSearch={setSearchLocation} />

            <Routes>
                <Route
                    path="/host-dashboard"
                    element={
                        <ProtectedRoute allowedRole="host">
                            <HostDashboard />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/"
                    element={<Home searchLocation={searchLocation} />}
                />
                <Route
                    path="/my-bookings"
                    element={
                        <ProtectedRoute allowedRole="guest">
                            <MyBookings />
                        </ProtectedRoute>
                    }
                />
                <Route
                path="/write-review/:bookingId"
                element={
                    <ProtectedRoute allowedRole="guest">
                    <WriteReview />
                    </ProtectedRoute>
                }
                />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/listing/:id" element={<ListingDetails />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
