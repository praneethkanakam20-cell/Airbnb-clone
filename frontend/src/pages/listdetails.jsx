
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/service";

function ListingDetails() {

    // URL nunchi listing ID receive chestham
    const { id } = useParams();

    const [listing, setListing] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchListing = async () => {
            try {
                const response = await API.get(`/listing/${id}`);

                setListing(response.data.data);

            } catch (error) {
                console.log(error);
                setError("Unable to load property details.");
            } finally {
                setLoading(false);
            }
        };

        fetchListing();

    }, [id]);

    if (loading) {
        return <p className="status-message">Loading property details...</p>;
    }

    if (error) {
        return <p className="status-message error-message">{error}</p>;
    }

    if (!listing) {
        return <p className="status-message">Property not found.</p>;
    }

    return (
        <main className="details-container">

            <Link to="/" className="back-link">
                ← Back to properties
            </Link>

            <div className="details-header">
                <div>
                    <span className="section-label">
                        {listing.category}
                    </span>

                    <h1>{listing.title}</h1>

                    <p className="details-location">
                        {listing.location}
                    </p>
                </div>

                <div className="details-price">
                    ₹{listing.price.toLocaleString("en-IN")}
                    <span> / night</span>
                </div>
            </div>

            <div className="details-image-placeholder">
                <span>{listing.category}</span>
            </div>

            <section className="details-content">

                <div className="details-description-section">
                    <h2>About this place</h2>

                    <p>{listing.description}</p>
                </div>

                <div className="host-card">
                    <span className="section-label">
                        PROPERTY HOST
                    </span>

                    <h3>{listing.host?.name || "Host"}</h3>

                    <p>Contact details will be available here.</p>
                </div>

            </section>

        </main>
    );
}

export default ListingDetails;
