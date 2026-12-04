
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/service";

function ListingDetails() {
    const { id } = useParams();

    const [listing, setListing] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchListing = async () => {
            try {
                const response = await API.get(`/listing/${id}`);
                setListing(response.data.data);
            } catch (err) {
                console.error(err);
                setError("Unable to find this property.");
            } finally {
                setLoading(false);
            }
        };

        fetchListing();
    }, [id]);

    if (loading) {
        return <p className="status-message">Loading property...</p>;
    }

    if (error || !listing) {
        return <p className="status-message error-message">{error || "Property not found."}</p>;
    }

    const image = listing.images?.[0];

    return (
        <main className="details-container">
            <Link to="/" className="back-link">← Back to properties</Link>

            <div className="details-heading">
                <div>
                    <span className="eyebrow">{listing.category}</span>
                    <h1>{listing.title}</h1>
                    <p>{listing.location}</p>
                </div>
                <strong>
                    ₹{Number(listing.price).toLocaleString("en-IN")} / night
                </strong>
            </div>

            <div className="details-image">
                {image && /^https?:\/\//i.test(image) ? (
                    <img src={image} alt={listing.title} />
                ) : (
                    <div className="image-placeholder">
                        <span>{listing.category}</span>
                        <strong>⌂</strong>
                    </div>
                )}
            </div>

            <section className="details-content">
                <div>
                    <h2>About this place</h2>
                    <p>{listing.description}</p>
                    <p className="host-info">
                        Hosted by {listing.host?.name || "Host"}
                    </p>
                </div>

                <aside className="booking-card">
                    <h3>
                        ₹{Number(listing.price).toLocaleString("en-IN")}
                        <span> / night</span>
                    </h3>
                    <p>Booking dates and availability will be added in the booking module.</p>
                    <button type="button" className="auth-submit" disabled>
                        Booking coming soon
                    </button>
                </aside>
            </section>
        </main>
    );
}

export default ListingDetails;
