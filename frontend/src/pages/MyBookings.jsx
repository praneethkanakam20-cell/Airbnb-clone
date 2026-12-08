
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/service";

function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchBookings = async () => {
        try {
            setError("");

            const response = await API.get("/bookings/my-bookings");

            setBookings(response.data.data || []);

        } catch (err) {
            console.error("Fetch Bookings Error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load your bookings."
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    if (loading) {
        return (
            <p className="status-message">
                Loading your bookings...
            </p>
        );
    }

    if (error) {
        return (
            <p className="status-message error-message">
                {error}
            </p>
        );
    }

    return (
        <main className="my-bookings-container">

            <div className="bookings-header">
                <h1>My Bookings</h1>
                <p>Manage your stays and share your experiences.</p>
            </div>

            {bookings.length === 0 ? (

                <div className="empty-bookings">
                    <h2>No bookings yet</h2>
                    <p>Explore properties and book your next stay.</p>

                    <Link to="/" className="back-link">
                        Explore Properties
                    </Link>
                </div>

            ) : (

                <div className="my-bookings-list">

                    {bookings.map((booking) => (

                        <article
                            className="my-booking-card"
                            key={booking._id}
                        >

                            <div className="my-booking-image">

                                {booking.listing?.images?.[0] ? (

                                    <img
                                        src={booking.listing.images[0]}
                                        alt={booking.listing.title}
                                    />

                                ) : (

                                    <div className="booking-image-placeholder">
                                        Property
                                    </div>

                                )}

                            </div>

                            <div className="my-booking-details">

                                <h2>
                                    {booking.listing?.title || "Property unavailable"}
                                </h2>

                                <p>
                                    {booking.listing?.location || "Location unavailable"}
                                </p>

                                <p>
                                    Check-in:{" "}
                                    {new Date(booking.checkIn).toLocaleDateString("en-IN")}
                                </p>

                                <p>
                                    Check-out:{" "}
                                    {new Date(booking.checkOut).toLocaleDateString("en-IN")}
                                </p>

                                <p>
                                    Total: ₹
                                    {Number(booking.totalPrice).toLocaleString("en-IN")}
                                </p>

                                <span className={`booking-status ${booking.status}`}>
                                    {booking.status}
                                </span>

                                {booking.canReview ? (

                                    <Link
                                        to={`/write-review/${booking._id}`}
                                        className="write-review-button"
                                    >
                                        Write a Review
                                    </Link>

                                ) : booking.alreadyReviewed ? (

                                    <p className="reviewed-label">
                                        ✓ Review submitted
                                    </p>

                                ) : null}

                            </div>

                        </article>

                    ))}

                </div>

            )}

        </main>
    );
}

export default MyBookings;