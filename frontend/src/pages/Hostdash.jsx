
import { useEffect, useState } from "react";
import API from "../services/service";

function HostDashboard() {

    // 1. INITIAL FORM DATA
    const initialForm = {
        title: "",
        description: "",
        location: "",
        latitude: "",
        longitude: "",
        price: "",
        category: "",
        images: ""
    };

    // 2. STATES
    const [listings, setListings] = useState([]);
    const [formData, setFormData] = useState(initialForm);
    const [editForm, setEditForm] = useState(initialForm);

    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    // 3. FETCH HOST LISTINGS
    const fetchMyListings = async () => {
        try {
            setError("");

            const response = await API.get("/listing/my-listings");

            setListings(response.data.data || []);

        } catch (err) {
            console.error("Fetch Listings Error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load your properties."
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMyListings();
    }, []);

    // 4. HANDLE CREATE FORM INPUTS
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // 5. HANDLE EDIT FORM INPUTS
    const handleEditChange = (e) => {
        const { name, value } = e.target;

        setEditForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // 6. PREPARE API PAYLOAD
    const preparePayload = (data) => ({
        title: data.title.trim(),
        description: data.description.trim(),
        location: data.location.trim(),

        latitude: data.latitude === ""
            ? undefined
            : Number(data.latitude),

        longitude: data.longitude === ""
            ? undefined
            : Number(data.longitude),

        price: Number(data.price),
        category: data.category.trim(),

        images: data.images
            .split(",")
            .map((image) => image.trim())
            .filter(Boolean)
    });

    // 7. VALIDATE FORM
    const validateForm = (data) => {

        if (
            !data.title.trim() ||
            !data.description.trim() ||
            !data.location.trim() ||
            !data.category.trim()
        ) {
            return "Please fill all required fields.";
        }

        const price = Number(data.price);

        if (!Number.isFinite(price) || price <= 0) {
            return "Please enter a valid price.";
        }

        // Latitude validation
        if (data.latitude !== "") {
            const latitude = Number(data.latitude);

            if (
                !Number.isFinite(latitude) ||
                latitude < -90 ||
                latitude > 90
            ) {
                return "Latitude must be between -90 and 90.";
            }
        }

        // Longitude validation
        if (data.longitude !== "") {
            const longitude = Number(data.longitude);

            if (
                !Number.isFinite(longitude) ||
                longitude < -180 ||
                longitude > 180
            ) {
                return "Longitude must be between -180 and 180.";
            }
        }

        // Both coordinates should be entered together
        if (
            (data.latitude === "" && data.longitude !== "") ||
            (data.latitude !== "" && data.longitude === "")
        ) {
            return "Please enter both latitude and longitude.";
        }

        return "";
    };

    // 8. CREATE PROPERTY
    const handleCreateListing = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        const validationError = validateForm(formData);

        if (validationError) {
            setError(validationError);
            return;
        }

        try {
            setSubmitting(true);

            const payload = preparePayload(formData);

            await API.post("/listing/create-list", payload);

            setMessage("Property created successfully!");

            setFormData(initialForm);

            await fetchMyListings();

        } catch (err) {
            console.error("Create Listing Error:", err);

            setError(
                err.response?.data?.message ||
                "Failed to create property."
            );

        } finally {
            setSubmitting(false);
        }
    };

    // 9. OPEN EDIT FORM
    const handleEditClick = (listing) => {
        setEditingId(listing._id);

        setEditForm({
            title: listing.title || "",
            description: listing.description || "",
            location: listing.location || "",

            latitude: listing.latitude != null
                ? String(listing.latitude)
                : "",

            longitude: listing.longitude != null
                ? String(listing.longitude)
                : "",

            price: String(listing.price ?? ""),
            category: listing.category || "",

            images: Array.isArray(listing.images)
                ? listing.images.join(", ")
                : ""
        });

        setMessage("");
        setError("");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // 10. CANCEL EDIT
    const handleCancelEdit = () => {
        setEditingId(null);
        setEditForm(initialForm);
        setError("");
    };

    // 11. UPDATE PROPERTY
    const handleUpdateListing = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        const validationError = validateForm(editForm);

        if (validationError) {
            setError(validationError);
            return;
        }

        try {
            setSubmitting(true);

            const payload = preparePayload(editForm);

            await API.put(
                `/listing/${editingId}`,
                payload
            );

            setMessage("Property updated successfully!");

            setEditingId(null);
            setEditForm(initialForm);

            await fetchMyListings();

        } catch (err) {
            console.error("Update Listing Error:", err);

            setError(
                err.response?.data?.message ||
                "Failed to update property."
            );

        } finally {
            setSubmitting(false);
        }
    };

    // 12. DELETE PROPERTY
    const handleDeleteListing = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this property?"
        );

        if (!confirmed) return;

        setMessage("");
        setError("");

        try {
            setDeletingId(id);

            await API.delete(`/listing/${id}`);

            setListings((prevListings) =>
                prevListings.filter(
                    (listing) => listing._id !== id
                )
            );

            if (editingId === id) {
                setEditingId(null);
                setEditForm(initialForm);
            }

            setMessage("Property deleted successfully!");

        } catch (err) {
            console.error("Delete Listing Error:", err);

            setError(
                err.response?.data?.message ||
                "Failed to delete property."
            );

        } finally {
            setDeletingId(null);
        }
    };

    // 13. RENDER DASHBOARD
    return (
        <div className="host-dashboard">

            <div className="dashboard-header">
                <div>
                    <h1>Host Dashboard</h1>
                    <p>Manage your properties and listings.</p>
                </div>
            </div>

            {message && (
                <p className="success-message">{message}</p>
            )}

            {error && (
                <p className="error-message">{error}</p>
            )}

            {/* CREATE PROPERTY FORM */}
            <div className="create-listing-section">

                <h2>Add New Property</h2>

                <form onSubmit={handleCreateListing}>

                    <input
                        type="text"
                        name="title"
                        placeholder="Property Title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Property Description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="location"
                        placeholder="Property Location"
                        value={formData.location}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="latitude"
                        placeholder="Latitude (Example: 16.3067)"
                        value={formData.latitude}
                        onChange={handleChange}
                        min="-90"
                        max="90"
                        step="any"
                    />

                    <input
                        type="number"
                        name="longitude"
                        placeholder="Longitude (Example: 80.4365)"
                        value={formData.longitude}
                        onChange={handleChange}
                        min="-180"
                        max="180"
                        step="any"
                    />

                    <p className="coordinate-hint">
                        Enter both latitude and longitude to display
                        your property on the map.
                    </p>

                    <input
                        type="number"
                        name="price"
                        placeholder="Price per night"
                        value={formData.price}
                        onChange={handleChange}
                        min="1"
                        required
                    />

                    <input
                        type="text"
                        name="category"
                        placeholder="Category (Apartment, Villa...)"
                        value={formData.category}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="images"
                        placeholder="Direct Image URLs separated by commas"
                        value={formData.images}
                        onChange={handleChange}
                    />

                    <button type="submit" disabled={submitting}>
                        {submitting ? "Creating..." : "Create Property"}
                    </button>

                </form>
            </div>

            {/* EDIT PROPERTY FORM */}
            {editingId && (
                <div className="edit-listing-section">

                    <h2>Edit Property</h2>

                    <form onSubmit={handleUpdateListing}>

                        <input
                            type="text"
                            name="title"
                            placeholder="Property Title"
                            value={editForm.title}
                            onChange={handleEditChange}
                            required
                        />

                        <textarea
                            name="description"
                            placeholder="Property Description"
                            value={editForm.description}
                            onChange={handleEditChange}
                            required
                        />

                        <input
                            type="text"
                            name="location"
                            placeholder="Location"
                            value={editForm.location}
                            onChange={handleEditChange}
                            required
                        />

                        <input
                            type="number"
                            name="latitude"
                            placeholder="Latitude"
                            value={editForm.latitude}
                            onChange={handleEditChange}
                            min="-90"
                            max="90"
                            step="any"
                        />

                        <input
                            type="number"
                            name="longitude"
                            placeholder="Longitude"
                            value={editForm.longitude}
                            onChange={handleEditChange}
                            min="-180"
                            max="180"
                            step="any"
                        />

                        <input
                            type="number"
                            name="price"
                            placeholder="Price per night"
                            value={editForm.price}
                            onChange={handleEditChange}
                            min="1"
                            required
                        />

                        <input
                            type="text"
                            name="category"
                            placeholder="Category"
                            value={editForm.category}
                            onChange={handleEditChange}
                            required
                        />

                        <input
                            type="text"
                            name="images"
                            placeholder="Direct Image URLs separated by commas"
                            value={editForm.images}
                            onChange={handleEditChange}
                        />

                        <button type="submit" disabled={submitting}>
                            {submitting ? "Updating..." : "Update Property"}
                        </button>

                        <button
                            type="button"
                            onClick={handleCancelEdit}
                        >
                            Cancel
                        </button>

                    </form>
                </div>
            )}

            {/* MY PROPERTIES */}
            <div className="my-listings-section">

                <h2>My Properties ({listings.length})</h2>

                {loading ? (

                    <p>Loading your properties...</p>

                ) : listings.length === 0 ? (

                    <p>You haven't created any properties yet.</p>

                ) : (

                    <div className="listing-grid">

                        {listings.map((listing) => (

                            <div
                                className="listing-card"
                                key={listing._id}
                            >

                                <div className="listing-image-wrapper">

                                    {listing.images?.[0] ? (

                                        <img
                                            src={listing.images[0]}
                                            alt={listing.title}
                                            className="listing-image"
                                            onError={(e) => {
                                                e.currentTarget.style.display = "none";
                                                e.currentTarget.nextElementSibling.style.display = "flex";
                                            }}
                                        />

                                    ) : null}

                                    <div
                                        className="image-placeholder"
                                        style={{
                                            display: listing.images?.[0]
                                                ? "none"
                                                : "flex"
                                        }}
                                    >
                                        Image unavailable
                                    </div>

                                </div>

                                <div className="listing-content">

                                    <h3>{listing.title}</h3>

                                    <p className="listing-location">
                                        {listing.location}
                                    </p>

                                    <p className="listing-category">
                                        {listing.category}
                                    </p>

                                    <p className="listing-description">
                                        {listing.description}
                                    </p>

                                    <h4 className="listing-price">
                                        ₹{listing.price}
                                        <span> / night</span>
                                    </h4>

                                    <div className="listing-actions">

                                        <button
                                            type="button"
                                            onClick={() => handleEditClick(listing)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleDeleteListing(listing._id)}
                                            disabled={deletingId === listing._id}
                                        >
                                            {deletingId === listing._id
                                                ? "Deleting..."
                                                : "Delete"}
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}

export default HostDashboard;