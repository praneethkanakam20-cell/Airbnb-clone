import { useParams } from "react-router-dom";

function ListingDetails() {

    const { id } = useParams();

    return (
        <div>
            <h1>Listing Details</h1>

            <p>Property ID: {id}</p>

            <h2>Beautiful Property</h2>

            <p>Location: Hyderabad</p>

            <p>Price: ₹2500 per night</p>

            <button>Book Now</button>
        </div>
    );
}

export default ListingDetails;