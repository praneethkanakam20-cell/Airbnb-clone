const mongoose = require("mongoose");
const Booking = require("../models/booking");
const Listing = require("../models/listing");
const Review = require("../models/review");

// Check property availability
async function checkAvailability(req, res) {
    try {
        // Get listing ID and dates from query parameters
        const { listingId, checkIn, checkOut } = req.query;

        // 1. Validate required fields
        if (!listingId || !checkIn || !checkOut) {
            return res.status(400).json({
                success: false,
                message: "Listing ID, check-in and check-out dates are required"
            });
        }

        // 2. Validate listing ID
        if (!/^[0-9a-fA-F]{24}$/.test(listingId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid listing ID"
            });
        }

        // 3. Validate date format
        const datePattern = /^\d{4}-\d{2}-\d{2}$/;

        if (
            !datePattern.test(checkIn) ||
            !datePattern.test(checkOut)
        ) {
            return res.status(400).json({
                success: false,
                message: "Dates must be in YYYY-MM-DD format"
            });
        }

        const startDate = new Date(`${checkIn}T00:00:00.000Z`);
        const endDate = new Date(`${checkOut}T00:00:00.000Z`);

        // Reject invalid calendar dates
        if (
            startDate.toISOString().slice(0, 10) !== checkIn ||
            endDate.toISOString().slice(0, 10) !== checkOut
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid calendar dates"
            });
        }

        // 4. Check date order
        if (startDate >= endDate) {
            return res.status(400).json({
                success: false,
                message: "Check-out must be after check-in"
            });
        }

        // 5. Check past dates
        const today = new Date();
        today.setUTCHours(0, 0, 0, 0);

        if (startDate < today) {
            return res.status(400).json({
                success: false,
                message: "Past dates cannot be selected"
            });
        }

        // 6. Check whether listing exists
        const listing = await Listing.findById(listingId);

        if (!listing) {
            return res.status(404).json({
                success: false,
                message: "Property not found"
            });
        }

        // 7. Find overlapping bookings
        const existingBooking = await Booking.findOne({
            listing: listingId,

            status: {
                $in: ["pending", "confirmed"]
            },

            checkIn: {
                $lt: endDate
            },

            checkOut: {
                $gt: startDate
            }
        });

        // 8. Return availability result
        if (existingBooking) {
            return res.status(200).json({
                success: true,
                available: false,
                message: "Property is not available for selected dates"
            });
        }

        return res.status(200).json({
            success: true,
            available: true,
            message: "Property is available for selected dates"
        });

    } catch (error) {
        console.error("Availability Check Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to check property availability"
        });
    }
}
async function createBooking(req, res) {
    const session = await mongoose.startSession();

    try {
        const { listingId, checkIn, checkOut } = req.body;

        // 1. Validate required fields
        if (!listingId || !checkIn || !checkOut) {
            return res.status(400).json({
                success: false,
                message: "Listing ID, check-in and check-out are required"
            });
        }

        // 2. Validate listing ID
        if (!mongoose.Types.ObjectId.isValid(listingId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid listing ID"
            });
        }

        // 3. Validate date format
        const datePattern = /^\d{4}-\d{2}-\d{2}$/;

        if (
            !datePattern.test(checkIn) ||
            !datePattern.test(checkOut)
        ) {
            return res.status(400).json({
                success: false,
                message: "Dates must be in YYYY-MM-DD format"
            });
        }

        const startDate = new Date(`${checkIn}T00:00:00.000Z`);
        const endDate = new Date(`${checkOut}T00:00:00.000Z`);

        // 4. Validate actual calendar dates
        if (
            startDate.toISOString().slice(0, 10) !== checkIn ||
            endDate.toISOString().slice(0, 10) !== checkOut
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid calendar dates"
            });
        }

        // 5. Validate date order
        if (startDate >= endDate) {
            return res.status(400).json({
                success: false,
                message: "Check-out must be after check-in"
            });
        }

        // 6. Prevent past bookings
        const today = new Date();
        today.setUTCHours(0, 0, 0, 0);

        if (startDate < today) {
            return res.status(400).json({
                success: false,
                message: "Past dates cannot be booked"
            });
        }

        let createdBooking;

        // 7. Perform booking inside a transaction
        await session.withTransaction(async () => {

            // Write to the listing document to serialize
            // simultaneous booking attempts for this property.
            const listing = await Listing.findByIdAndUpdate(
                listingId,
                { $inc: { bookingVersion: 1 } },
                { new: true, session }
            );

            if (!listing) {
                const error = new Error("Property not found");
                error.statusCode = 404;
                throw error;
            }

            // Prevent hosts from booking their own property
            if (
                listing.host &&
                listing.host.toString() === req.user._id.toString()
            ) {
                const error = new Error(
                    "You cannot book your own property"
                );
                error.statusCode = 403;
                throw error;
            }

            // 8. Check overlapping bookings again
            const existingBooking = await Booking.findOne({
                listing: listingId,
                status: { $in: ["pending", "confirmed"] },
                checkIn: { $lt: endDate },
                checkOut: { $gt: startDate }
            }).session(session);

            if (existingBooking) {
                const error = new Error(
                    "Property is already booked for these dates"
                );
                error.statusCode = 409;
                throw error;
            }

            // 9. Calculate number of nights
            const millisecondsPerDay = 1000 * 60 * 60 * 24;

            const nights = Math.round(
                (endDate - startDate) / millisecondsPerDay
            );

            // Calculate price on backend
            const totalPrice = nights * listing.price;

            // 10. Create booking
            const bookings = await Booking.create(
                [{
                    user: req.user._id,
                    listing: listing._id,
                    checkIn: startDate,
                    checkOut: endDate,
                    totalPrice,
                    status: "confirmed"
                }],
                { session }
            );

            createdBooking = bookings[0];
        });

        return res.status(201).json({
            success: true,
            message: "Booking created successfully",
            data: createdBooking
        });

    } catch (error) {
        console.error("Create Booking Error:", error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : "Unable to create booking"
        });

    } finally {
        await session.endSession();
    }
}

// =====================================
// 3. GET LOGGED-IN GUEST BOOKINGS
// =====================================

const getMyBookings = async (req, res) => {
    try {
        // Logged-in guest bookings fetch chestham
        const bookings = await Booking.find({
            user: req.user._id
        })
            .populate("listing", "title location price images")
            .sort({ createdAt: -1 });

        // Ee bookings ki already reviews unnayo check chestham
        const bookingIds = bookings.map((booking) => booking._id);

        const reviewedBookings = await Review.find({
            booking: { $in: bookingIds }
        }).select("booking");

        const reviewedIds = new Set(
            reviewedBookings.map((review) => review.booking.toString())
        );

        // Review eligibility calculate chestham
        const data = bookings.map((booking) => {
            const bookingData = booking.toObject();

            const checkoutDate = new Date(booking.checkOut);
            const stayCompleted = checkoutDate <= new Date();

            const correctStatus = [
                "confirmed",
                "completed"
            ].includes(booking.status);

            const alreadyReviewed = reviewedIds.has(
                booking._id.toString()
            );

            return {
                ...bookingData,
                canReview:
                    stayCompleted &&
                    correctStatus &&
                    !alreadyReviewed,

                alreadyReviewed
            };
        });

        return res.status(200).json({
            success: true,
            count: data.length,
            data
        });

    } catch (error) {
        console.error("Get My Bookings Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch your bookings."
        });
    }
};

module.exports = {
    checkAvailability,
    createBooking,
    getMyBookings
};