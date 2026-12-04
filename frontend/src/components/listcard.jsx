
import { Link } from "react-router-dom";

function ListingCard({ listing }) {
    const image = listing.images?.[0];

    return (
        <Link
            to={`/listing/${listing._id}`}
            className="listing-card"
        >
            <div className="listing-image">
                {image && /^https?:\/\//i.test(image) ? (
                    <img src={image} alt={listing.title} />
                ) : (
                    <div className="image-placeholder">
                        <span>{listing.category}</span>
                        <strong>⌂</strong>
                    </div>
                )}

                <span className="category-badge">
                    {listing.category}
                </span>
            </div>

            <div className="listing-info">
                <div className="listing-title-row">
                    <h3>{listing.title}</h3>
                    <span className="rating">★ New</span>
                </div>

                <p className="listing-location">
                    {listing.location}
                </p>

                <p className="listing-description">
                    {listing.description}
                </p>

                <p className="listing-price">
                    ₹{Number(listing.price).toLocaleString("en-IN")}
                    <span> / night</span>
                </p>
            </div>
        </Link>
    );
}

export default ListingCard;
