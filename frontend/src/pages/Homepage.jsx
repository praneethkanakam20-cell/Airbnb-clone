
import { useEffect, useState } from "react";
import API from "../services/service";
import ListingCard from "../components/listcard";

function Home({ searchLocation }) {
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    // Fetch all listings from backend
    useEffect(() => {
        const fetchListings = async () => {
            try {
                const response = await API.get("/listing/all-lists");
                setListings(response.data.data || []);
            } catch (err) {
                console.error("Error fetching listings:", err);
                setError("Unable to load properties. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchListings();
    }, []);

    // Get unique categories from listings
    const categories = [
        "All",
        ...new Set(listings.map((listing) => listing.category).filter(Boolean))
    ];

    // Filter listings using location and category
    const filteredListings = listings.filter((listing) => {
        const matchesLocation = listing.location
            .toLowerCase()
            .includes(searchLocation.toLowerCase());

        const matchesCategory =
            selectedCategory === "All" ||
            listing.category === selectedCategory;

        return matchesLocation && matchesCategory;
    });

    return (
        <main className="home-container">

            <section className="hero-section">
                <div className="hero-content">
                    <span className="hero-label">FIND YOUR PLACE</span>

                    <h1>
                        A stay worth <br />
                        <span>remembering.</span>
                    </h1>

                    <p>
                        Discover beautiful homes, unique spaces
                        and unforgettable stays around the world.
                    </p>

                    <a href="#properties" className="hero-button">
                        Explore stays <span>→</span>
                    </a>
                </div>

                <div className="hero-decoration">
                    <div className="hero-circle">
                        <span>STAY</span>
                        <strong>somewhere<br />beautiful.</strong>
                    </div>
                </div>
            </section>

            <section className="properties-section" id="properties">

                <div className="section-heading">
                    <div>
                        <span className="section-label">
                            HANDPICKED FOR YOU
                        </span>

                        <h2>Explore properties</h2>

                        <p>
                            {searchLocation
                                ? `Showing stays in "${searchLocation}"`
                                : "Find a place that feels like home."}
                        </p>
                    </div>

                    <span className="property-count">
                        {filteredListings.length} properties
                    </span>
                </div>

                {/* Category filters */}
                <div className="category-filters">
                    {categories.map((category) => (
                        <button
                            key={category}
                            className={
                                selectedCategory === category
                                    ? "category-button active"
                                    : "category-button"
                            }
                            onClick={() => setSelectedCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {loading && (
                    <p className="status-message">
                        Finding beautiful stays...
                    </p>
                )}

                {error && (
                    <p className="status-message error-message">
                        {error}
                    </p>
                )}

                {!loading && !error && filteredListings.length === 0 && (
                    <div className="empty-state">
                        <h3>No properties found</h3>
                        <p>Try another location or category.</p>

                        <button
                            className="primary-btn"
                            onClick={() => {
                                setSelectedCategory("All");
                            }}
                        >
                            Clear category filter
                        </button>
                    </div>
                )}

                {!loading && !error && filteredListings.length > 0 && (
                    <div className="listing-grid">
                        {filteredListings.map((listing) => (
                            <ListingCard
                                key={listing._id}
                                listing={listing}
                            />
                        ))}
                    </div>
                )}

            </section>

        </main>
    );
}

export default Home;
