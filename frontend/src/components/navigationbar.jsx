import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">

            <Link to="/" className="logo">
                Airbnb
            </Link>

            <div className="search-bar">
                <span>Anywhere</span>
                <span>Any week</span>
                <span>Add guests</span>
                <button>Search</button>
            </div>

            <div className="nav-links">
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
            </div>

        </nav>
    );
}

export default Navbar;