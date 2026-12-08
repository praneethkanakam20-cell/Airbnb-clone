
import { useEffect, useState } from "react";
import API from "../services/service";

function ListingReviews({ listingId }) {
  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true);

        const response = await API.get(
          `/reviews/listing/${listingId}`
        );

        setReviews(response.data.data || []);
        setAverageRating(response.data.averageRating || 0);
        setTotalReviews(response.data.totalReviews || 0);

      } catch (err) {
        setError("Unable to load reviews");
      } finally {
        setLoading(false);
      }
    };

    if (listingId) {
      fetchReviews();
    }
  }, [listingId]);

  if (loading) {
    return <p>Loading reviews...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <section className="listing-reviews">
      <h2>Guest Reviews</h2>

      <div className="average-rating">
        <span className="average-rating-star">★</span>

        <strong>{averageRating.toFixed(1)}</strong>

        <span>
          ({totalReviews} reviews)
        </span>
      </div>

      {reviews.length === 0 ? (
        <p className="no-reviews">
          No reviews yet. Be the first to share your experience!
        </p>
      ) : (
        <div className="reviews-grid">
          {reviews.map((review) => (
            <div className="review-card" key={review._id}>
              <div className="review-header">
                <h3>
                  {review.user?.name || "Guest"}
                </h3>

                <span className="review-rating">
                  {"★".repeat(review.rating)}
                  {"☆".repeat(5 - review.rating)}
                </span>
              </div>

              <p className="review-comment">
                {review.comment}
              </p>

              <small className="review-date">
                {new Date(review.createdAt).toLocaleDateString()}
              </small>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default ListingReviews;