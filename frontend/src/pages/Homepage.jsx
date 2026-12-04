
import { useEffect, useState } from "react";
import API from "../services/service";
import ListingCard from "../components/listcard";

function Home() {
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchListings = async () => {
            try {
                const response = await API.get("/listing/all-lists");
                setListings(response.data.data || []);
            } catch (err) {
                console.error(err);
                setError("Unable to load properties. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchListings();
    }, []);

    return (
        <main className="home-container">

            <section className="hero-section">
                <div className="hero-content">
                    <span className="eyebrow">
                        YOUR NEXT JOURNEY STARTS HERE
                    </span>

                    <h1>
                        Find a place<br />
                        <span>to call your own.</span>
                    </h1>

                    <p>
                        From peaceful escapes to city hideaways,
                        discover stays made for your kind of travel.
                    </p>

                    <a href="#properties" className="hero-button">
                        Explore properties <span>→</span>
                    </a>
                </div>

                <div className="hero-art">
                    <div className="hero-art-inner">
                        <span>THE ART OF</span>
                        <strong>staying<br />somewhere<br />beautiful.</strong>
                        <span className="art-line"></span>
                    </div>
                </div>
            </section>

            <section className="properties-section" id="properties">
                <div className="section-heading">
                    <div>
                        <span className="eyebrow">
                            CURATED SPACES
                        </span>
                        <h2>Explore properties</h2>
                        <p>Find your perfect stay, wherever life takes you.</p>
                    </div>

                    <span className="property-count">
                        {listings.length} stays
                    </span>
                </div>

                {loading && (
                    <p className="status-message">
                        Discovering beautiful stays...
                    </p>
                )}

                {error && (
                    <p className="status-message error-message">
                        {error}
                    </p>
                )}

                {!loading && !error && listings.length === 0 && (
                    <p className="status-message">
                        No properties available right now.
                    </p>
                )}

                {!loading && !error && listings.length > 0 && (
                    <div className="listing-grid">
                        {listings.map((listing) => (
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
