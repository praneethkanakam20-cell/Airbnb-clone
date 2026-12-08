
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar({ onSearch }) {
    const navigate = useNavigate();

    const [location, setLocation] = useState("");
    const [date, setDate] = useState("");
    const [guests, setGuests] = useState(1);

    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("user") || "null");
        } catch {
            return null;
        }
    });

    useEffect(() => {
        const updateUser = () => {
            try {
                setUser(JSON.parse(localStorage.getItem("user") || "null"));
            } catch {
                setUser(null);
            }
        };

        window.addEventListener("auth-change", updateUser);

        return () => {
            window.removeEventListener("auth-change", updateUser);
        };
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();

        onSearch?.(location.trim());
        navigate("/");
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setUser(null);
        window.dispatchEvent(new Event("auth-change"));

        navigate("/login");
    };

    return (
        <nav className="navbar">

            <Link to="/" className="navbar-brand">
                stay<span>scape.</span>
            </Link>

            <form className="navbar-search" onSubmit={handleSearch}>

                <div className="search-field where-field">
                    <label>WHERE</label>
                    <input
                        type="text"
                        placeholder="Search destination"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                    />
                </div>

                <div className="search-field">
                    <label>WHEN</label>
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                    />
                </div>

                <div className="search-field">
                    <label>WHO</label>
                    <input
                        type="number"
                        min="1"
                        max="20"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        aria-label="Number of guests"
                    />
                </div>

                <button type="submit" className="search-button">
                    Search
                </button>

            </form>

            <div className="navbar-actions">

                {user ? (
                    <>

                        {/* HOST LINK */}
                        {user.role === "host" && (
                            <Link
                                to="/host-dashboard"
                                className="navbar-link"
                            >
                                Host Dashboard
                            </Link>
                        )}

                        {/* GUEST LINK */}
                        {user.role === "guest" && (
                            <Link
                                to="/my-bookings"
                                className="navbar-link"
                            >
                                My Bookings
                            </Link>
                        )}

                        <span className="navbar-user">
                            Hi, {user.name}
                        </span>

                        <button
                            type="button"
                            className="navbar-logout"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>

                    </>
                ) : (
                    <>
                        <Link to="/login" className="navbar-link">
                            Login
                        </Link>

                        <Link to="/register" className="navbar-signup">
                            Sign up
                        </Link>
                    </>
                )}

            </div>

        </nav>
    );
}

export default Navbar;