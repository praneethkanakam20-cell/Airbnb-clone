
import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar({ onSearch }) {
    const [location, setLocation] = useState("");

    const handleSearch = (event) => {
        event.preventDefault();
        onSearch(location.trim());
    };

    return (
        <header className="navbar">
            <Link to="/" className="logo">
                stay<span>scape.</span>
            </Link>

            <form className="search-bar" onSubmit={handleSearch}>
                <div className="search-item location-search">
                    <small>WHERE</small>
                    <input
                        type="text"
                        placeholder="Search destination"
                        value={location}
                        onChange={(event) => setLocation(event.target.value)}
                    />
                </div>

                <div className="search-item">
                    <small>WHEN</small>
                    <span>Any week</span>
                </div>

                <div className="search-item">
                    <small>WHO</small>
                    <span>Add guests</span>
                </div>

                <button className="search-button" type="submit">
                    Search
                </button>
            </form>

            <div className="nav-links">
                <Link to="/login">Login</Link>

                <Link to="/register" className="register-button">
                    Sign up
                </Link>
            </div>
        </header>
    );
}

export default Navbar;
