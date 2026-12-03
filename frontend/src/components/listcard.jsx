import { Link } from "react-router-dom";
function ListingCard({ listing }) {
    return (
        <div className="listing-card">
            <Link to={`/listings/${listing.id}`}>
                <img
                    src={listing.image}
                    alt={listing.title}
                />
            </Link>
            <div className="listing-info">
                <div className="listing-heading">
                    <h3>{listing.title}</h3>
                    <span>⭐ {listing.rating}</span>
                </div>
                <p>{listing.location}</p>
                <p>
                    <strong>₹{listing.price}</strong> night
                </p>
            </div>
        </div>
    );
}
export default ListingCard;