const mongoose = require("mongoose");
const listingschema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    latitude: {
        type: Number,
        min: -90,
        max: 90
    },
    longitude: {
        type: Number,
        min: -180,
        max: 180
    },
    price: {
        type: Number,
        required: true
    },
    bookingVersion: {
        type: Number,
        default: 0
    },
    images: [{
        type: String
    }],
    category: {
        type: String,
        required: true
    },
    host: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });
const Listing = mongoose.model("Listing", listingschema);
module.exports = Listing;