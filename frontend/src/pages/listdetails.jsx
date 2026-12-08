
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import PropertyMap from "../components/PropertyMap";
import ListingReviews from "../components/ListingReviews";
import API from "../services/service";

function ListingDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [listing, setListing] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Booking states
    const [checkIn, setCheckIn] = useState(null);
    const [checkOut, setCheckOut] = useState(null);

    const [checkingAvailability, setCheckingAvailability] = useState(false);
    const [bookingLoading, setBookingLoading] = useState(false);

    const [available, setAvailable] = useState(null);
    const [bookingMessage, setBookingMessage] = useState("");
    const [bookingError, setBookingError] = useState("");

    // Fetch listing details
    useEffect(() => {
        const fetchListing = async () => {
            try {
                setLoading(true);
                setError("");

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

    // Date object ni YYYY-MM-DD format loki convert chestham
    const formatDate = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    };

    // Check-in date change
    const handleCheckInChange = (date) => {
        setCheckIn(date);
        setCheckOut(null);
        setAvailable(null);
        setBookingMessage("");
        setBookingError("");
    };

    // Check-out date change
    const handleCheckOutChange = (date) => {
        setCheckOut(date);
        setAvailable(null);
        setBookingMessage("");
        setBookingError("");
    };

    // Check availability
    const handleCheckAvailability = async () => {
        if (!checkIn || !checkOut) {
            setBookingError(
                "Please select both check-in and check-out dates."
            );
            return;
        }

        if (checkOut <= checkIn) {
            setBookingError(
                "Check-out date must be after check-in date."
            );
            return;
        }

        try {
            setCheckingAvailability(true);
            setAvailable(null);
            setBookingError("");
            setBookingMessage("");

            const response = await API.get("/bookings/availability", {
                params: {
                    listingId: id,
                    checkIn: formatDate(checkIn),
                    checkOut: formatDate(checkOut)
                }
            });

            if (response.data.available) {
                setAvailable(true);

                setBookingMessage(
                    "Great! This property is available for your selected dates."
                );

            } else {
                setAvailable(false);

                setBookingError(
                    "Sorry! This property is already booked for these dates."
                );
            }

        } catch (error) {
            console.log(error);

            setBookingError(
                error.response?.data?.message ||
                "Unable to check availability."
            );

        } finally {
            setCheckingAvailability(false);
        }
    };

    // Create booking
    const handleBooking = async () => {
        const token = localStorage.getItem("token");
        const user = JSON.parse(
            localStorage.getItem("user") || "null"
        );

        if (!token || !user) {
            navigate("/login");
            return;
        }

        if (user.role !== "guest") {
            setBookingError("Only guests can book a property.");
            return;
        }

        try {
            setBookingLoading(true);
            setBookingError("");
            setBookingMessage("");

            const response = await API.post("/bookings", {
                listingId: id,
                checkIn: formatDate(checkIn),
                checkOut: formatDate(checkOut)
            });

            setBookingMessage(
                response.data.message || "Booking successful!"
            );

            setAvailable(null);
            setCheckIn(null);
            setCheckOut(null);

        } catch (error) {
            console.log(error);

            setBookingError(
                error.response?.data?.message ||
                "Booking failed. Please try again."
            );

            // Availability result stale ayyi undochu
            setAvailable(null);

        } finally {
            setBookingLoading(false);
        }
    };

    // Loading state
    if (loading) {
        return (
            <p className="status-message">
                Loading property details...
            </p>
        );
    }

    // Error state
    if (error) {
        return (
            <p className="status-message error-message">
                {error}
            </p>
        );
    }

    // Listing not found
    if (!listing) {
        return (
            <p className="status-message">
                Property not found.
            </p>
        );
    }

    // Calculate total nights
    const nights =
        checkIn && checkOut
            ? Math.round(
                (checkOut - checkIn) / (1000 * 60 * 60 * 24)
            )
            : 0;

    return (
        <main className="details-container">

            {/* Back navigation */}
            <Link to="/" className="back-link">
                ← Back to properties
            </Link>

            {/* Listing header */}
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
                    ₹{Number(listing.price).toLocaleString("en-IN")}
                    <span> / night</span>
                </div>

            </div>

            {/* Listing image */}
            <div className="details-image-placeholder">
                <span>{listing.category}</span>
            </div>

            {/* Listing description and host */}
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

                    <p>
                        Contact details will be available here.
                    </p>

                </div>

            </section>

            {/* Property Map */}
            <PropertyMap
                latitude={listing.latitude}
                longitude={listing.longitude}
                title={listing.title}
                location={listing.location}
            />

            {/* Guest Reviews */}
            <ListingReviews listingId={listing._id} />

            {/* Booking Section */}
            <section className="booking-section">

                <h2>Reserve this property</h2>

                <p className="booking-price">
                    ₹{Number(listing.price).toLocaleString("en-IN")}
                    {" / night"}
                </p>

                {/* Date selection */}
                <div className="booking-date-fields">

                    <div className="booking-date-field">

                        <label>Check-in</label>

                        <DatePicker
                            selected={checkIn}
                            onChange={handleCheckInChange}
                            minDate={new Date()}
                            placeholderText="Select check-in"
                            dateFormat="dd/MM/yyyy"
                        />

                    </div>

                    <div className="booking-date-field">

                        <label>Check-out</label>

                        <DatePicker
                            selected={checkOut}
                            onChange={handleCheckOutChange}
                            minDate={
                                checkIn
                                    ? new Date(
                                        checkIn.getFullYear(),
                                        checkIn.getMonth(),
                                        checkIn.getDate() + 1
                                    )
                                    : new Date()
                            }
                            placeholderText="Select check-out"
                            dateFormat="dd/MM/yyyy"
                            disabled={!checkIn}
                        />

                    </div>

                </div>

                {/* Total price calculation */}
                {nights > 0 && (
                    <p className="booking-total">

                        {nights} nights × ₹
                        {Number(listing.price).toLocaleString("en-IN")}

                        {" = "}

                        <strong>
                            ₹
                            {(
                                nights * Number(listing.price)
                            ).toLocaleString("en-IN")}
                        </strong>

                    </p>
                )}

                {/* Availability button */}
                <button
                    className="booking-button"
                    onClick={handleCheckAvailability}
                    disabled={
                        checkingAvailability || bookingLoading
                    }
                >
                    {checkingAvailability
                        ? "Checking..."
                        : "Check Availability"}
                </button>

                {/* Success message */}
                {bookingMessage && (
                    <p className="booking-success-message">
                        {bookingMessage}
                    </p>
                )}

                {/* Error message */}
                {bookingError && (
                    <p className="booking-error-message">
                        {bookingError}
                    </p>
                )}

                {/* Book now button */}
                {available === true && (
                    <button
                        className="booking-button book-now-button"
                        onClick={handleBooking}
                        disabled={bookingLoading}
                    >
                        {bookingLoading
                            ? "Booking..."
                            : "Book Now"}
                    </button>
                )}

            </section>

        </main>
    );
}

export default ListingDetails;
