
const Review = require("../models/review");
const Booking = require("../models/booking");
const Listing = require("../models/listing");

// =====================================
// 1. CREATE REVIEW
// =====================================

const createReview = async (req, res) => {
    try {
        const { bookingId, rating, comment } = req.body;

        // Input validation
        if (!bookingId || !rating || !comment?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Booking ID, rating and comment are required."
            });
        }

        if (!Number.isInteger(Number(rating)) ||
            Number(rating) < 1 ||
            Number(rating) > 5) {
            return res.status(400).json({
                success: false,
                message: "Rating must be between 1 and 5."
            });
        }

        if (comment.trim().length > 1000) {
            return res.status(400).json({
                success: false,
                message: "Comment cannot exceed 1000 characters."
            });
        }

        // Find booking belonging to logged-in guest
        const booking = await Booking.findOne({
            _id: bookingId,
            user: req.user._id
        });

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: "Booking not found."
            });
        }

        // Check booking status
        if (
            booking.status !== "confirmed" &&
            booking.status !== "completed"
        ) {
            return res.status(400).json({
                success: false,
                message: "Only confirmed completed stays can be reviewed."
            });
        }

        // Check whether checkout date has passed
        if (new Date(booking.checkOut) > new Date()) {
            return res.status(400).json({
                success: false,
                message: "You can review only after your stay is completed."
            });
        }

        // Verify listing still exists
        const listing = await Listing.findById(booking.listing);

        if (!listing) {
            return res.status(404).json({
                success: false,
                message: "Property not found."
            });
        }

        // Mark booking as completed after checkout
        if (booking.status === "confirmed") {
            booking.status = "completed";
            await booking.save();
        }

        // Create review
        const review = await Review.create({
            user: req.user._id,
            listing: booking.listing,
            booking: booking._id,
            rating: Number(rating),
            comment: comment.trim()
        });

        return res.status(201).json({
            success: true,
            message: "Review submitted successfully!",
            data: review
        });

    } catch (error) {
        console.error("Create Review Error:", error);

        // Duplicate booking review
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "You have already reviewed this booking."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to submit review."
        });
    }
};


// =====================================
// 2. GET REVIEWS FOR A LISTING
// =====================================

const getListingReviews = async (req, res) => {
    try {
        const { listingId } = req.params;

        const listing = await Listing.findById(listingId);

        if (!listing) {
            return res.status(404).json({
                success: false,
                message: "Property not found."
            });
        }

        // Fetch reviews
        const reviews = await Review.find({
            listing: listingId
        })
            .populate("user", "name")
            .sort({ createdAt: -1 });

        // Calculate average rating
        const result = await Review.aggregate([
            {
                $match: {
                    listing: listing._id
                }
            },
            {
                $group: {
                    _id: "$listing",
                    averageRating: { $avg: "$rating" },
                    totalReviews: { $sum: 1 }
                }
            }
        ]);

        const averageRating = result.length > 0
            ? Number(result[0].averageRating.toFixed(1))
            : 0;

        const totalReviews = result.length > 0
            ? result[0].totalReviews
            : 0;

        return res.status(200).json({
            success: true,
            averageRating,
            totalReviews,
            data: reviews
        });

    } catch (error) {
        console.error("Get Reviews Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch reviews."
        });
    }
};


module.exports = {
    createReview,
    getListingReviews
};