
const express = require("express");

const router = express.Router();

const {
    checkAvailability,
    createBooking,
    getMyBookings
} = require("../controllers/bookingController");

const authMiddleware = require("../middleware/authmiddleware");
const roleMiddleware = require("../middleware/rolemiddleware");

// Check property availability
router.get("/availability", checkAvailability);

// Create a booking
router.post(
    "/",
    authMiddleware,
    roleMiddleware("guest"),
    createBooking
);
router.get(
    "/my-bookings",
    authMiddleware,
    roleMiddleware("guest"),
    getMyBookings
);

module.exports = router;
