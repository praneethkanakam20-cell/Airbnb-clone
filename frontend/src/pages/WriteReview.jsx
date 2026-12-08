
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/service";

function WriteReview() {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (rating === 0) {
      setError("Please select a rating");
      return;
    }

    if (!comment.trim()) {
      setError("Please write a comment");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await API.post("/reviews", {
        bookingId,
        rating,
        comment: comment.trim()
      });

      if (response.data.success) {
        alert("Review submitted successfully!");
        navigate("/my-bookings");
      }
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to submit review"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="write-review-container">
      <div className="write-review-card">
        <h2>Share Your Experience</h2>
        <p>How was your stay? Let other guests know.</p>

        <form onSubmit={handleSubmit}>
          <label>Your Rating</label>

          <div className="rating-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                className={star <= rating ? "star active" : "star"}
                onClick={() => setRating(star)}
              >
                ★
              </button>
            ))}
          </div>

          <label htmlFor="review-comment">
            Your Review
          </label>

          <textarea
            id="review-comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write about your experience..."
            rows="5"
            maxLength="1000"
          />

          <div className="review-character-count">
            {comment.length}/1000
          </div>

          {error && (
            <p className="review-error">{error}</p>
          )}

          <button
            type="submit"
            className="submit-review-button"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit Review"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default WriteReview;