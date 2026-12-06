
import { useEffect, useState } from "react";
import API from "../services/service";
import ListingCard from "../components/listcard";

function Home({ searchLocation = "" }) {

    // =====================================
    // 1. STATES
    // =====================================

    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [selectedCategory, setSelectedCategory] = useState("All");

    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    const [sortBy, setSortBy] = useState("default");


    // =====================================
    // 2. FETCH LISTINGS FROM BACKEND
    // =====================================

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


    // =====================================
    // 3. GET UNIQUE CATEGORIES
    // =====================================

    const categories = [
        "All",
        ...new Set(
            listings
                .map((listing) => listing.category)
                .filter(Boolean)
        )
    ];


    // =====================================
    // 4. FILTER LISTINGS
    // =====================================

    const normalizedSearch = searchLocation.trim().toLowerCase();

    const filteredListings = listings.filter((listing) => {

        // Location filtering
        const listingLocation = (listing.location || "")
            .trim()
            .toLowerCase();

        const matchesLocation =
            normalizedSearch === "" ||
            listingLocation.includes(normalizedSearch);


        // Category filtering
        const matchesCategory =
            selectedCategory === "All" ||
            listing.category === selectedCategory;


        // Price filtering
        const minimum = minPrice === ""
            ? 0
            : Number(minPrice);

        const maximum = maxPrice === ""
            ? Infinity
            : Number(maxPrice);

        const matchesPrice =
            listing.price >= minimum &&
            listing.price <= maximum;


        // All conditions must be true
        return (
            matchesLocation &&
            matchesCategory &&
            matchesPrice
        );

    });


    // =====================================
    // 5. SORT LISTINGS
    // =====================================

    const sortedListings = [...filteredListings].sort((a, b) => {

        if (sortBy === "low-to-high") {

            return a.price - b.price;

        }

        if (sortBy === "high-to-low") {

            return b.price - a.price;

        }

        return 0;

    });


    // =====================================
    // 6. CLEAR FILTERS
    // =====================================

    const clearFilters = () => {

        setSelectedCategory("All");

        setMinPrice("");

        setMaxPrice("");

        setSortBy("default");

    };


    // =====================================
    // 7. JSX RETURN
    // =====================================

    return (

        <main className="home-container">

            {/* HERO SECTION */}

            <section className="hero-section">

                <div className="hero-content">

                    <span className="hero-label">
                        FIND YOUR PLACE
                    </span>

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

                        <strong>
                            somewhere<br />
                            beautiful.
                        </strong>

                    </div>

                </div>

            </section>


            {/* PROPERTIES SECTION */}

            <section className="properties-section" id="properties">


                {/* SECTION HEADING */}

                <div className="section-heading">

                    <div>

                        <span className="section-label">
                            HANDPICKED FOR YOU
                        </span>

                        <h2>
                            Explore properties
                        </h2>

                        <p>
                            {searchLocation.trim()
                                ? `Showing stays in "${searchLocation.trim()}"`
                                : "Find a place that feels like home."}
                        </p>

                    </div>


                    <span className="property-count">

                        {sortedListings.length} properties

                    </span>

                </div>


                {/* CATEGORY FILTER */}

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


                {/* PRICE AND SORT FILTERS */}

                <div className="advanced-filters">


                    {/* MINIMUM PRICE */}

                    <div className="price-filter">

                        <label>
                            Minimum Price (₹)
                        </label>

                        <input
                            type="number"
                            min="0"
                            placeholder="Min price"

                            value={minPrice}

                            onChange={(e) => {

                                setMinPrice(e.target.value);

                            }}
                        />

                    </div>


                    {/* MAXIMUM PRICE */}

                    <div className="price-filter">

                        <label>
                            Maximum Price (₹)
                        </label>

                        <input
                            type="number"
                            min="0"
                            placeholder="Max price"

                            value={maxPrice}

                            onChange={(e) => {

                                setMaxPrice(e.target.value);

                            }}
                        />

                    </div>


                    {/* SORTING */}

                    <div className="sort-filter">

                        <label>
                            Sort by
                        </label>

                        <select
                            value={sortBy}

                            onChange={(e) => {

                                setSortBy(e.target.value);

                            }}
                        >

                            <option value="default">
                                Default
                            </option>

                            <option value="low-to-high">
                                Price: Low to High
                            </option>

                            <option value="high-to-low">
                                Price: High to Low
                            </option>

                        </select>

                    </div>


                    {/* CLEAR FILTERS */}

                    <button
                        className="clear-filter-button"

                        onClick={clearFilters}
                    >

                        Clear filters

                    </button>

                </div>


                {/* LOADING STATE */}

                {loading && (

                    <p className="status-message">
                        Finding beautiful stays...
                    </p>

                )}


                {/* ERROR STATE */}

                {!loading && error && (

                    <p className="status-message error-message">
                        {error}
                    </p>

                )}


                {/* EMPTY STATE */}

                {!loading &&
                    !error &&
                    sortedListings.length === 0 && (

                        <div className="empty-state">

                            <h3>
                                No properties found
                            </h3>

                            <p>
                                {normalizedSearch
                                    ? `No stays available in "${searchLocation.trim()}". Try another location.`
                                    : "No properties match your selected filters."}
                            </p>

                            <button
                                className="primary-btn"
                                onClick={clearFilters}
                            >

                                Clear filters

                            </button>

                        </div>

                    )}


                {/* DISPLAY PROPERTY CARDS */}

                {!loading &&
                    !error &&
                    sortedListings.length > 0 && (

                        <div className="listing-grid">

                            {sortedListings.map((listing) => (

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
