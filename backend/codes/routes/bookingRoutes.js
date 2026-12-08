
const express = require("express");

const router = express.Router();

const {
    checkAvailability,
    createBooking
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

module.exports = router;
