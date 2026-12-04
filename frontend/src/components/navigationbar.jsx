
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <header className="navbar">
            <Link to="/" className="logo">
                stayscape<span>.</span>
            </Link>

            <div className="search-bar">
                <div className="search-item">
                    <small>LOCATION</small>
                    <span>Anywhere</span>
                </div>

                <div className="search-item">
                    <small>DATES</small>
                    <span>Any week</span>
                </div>

                <div className="search-item">
                    <small>GUESTS</small>
                    <span>Add guests</span>
                </div>

                <button className="search-button" type="button">
                    <span>Search</span>
                    <span className="search-icon">⌕</span>
                </button>
            </div>

            <nav className="nav-links">
                <Link to="/login">Log in</Link>
                <Link to="/register" className="signup-link">
                    Sign up
                </Link>
            </nav>
        </header>
    );
}

export default Navbar;
