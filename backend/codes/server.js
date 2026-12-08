const express=require("express");
require("dotenv").config({path : "../.env"});
const mongodb = require("./mongodbcrt/db");
const cors = require("cors");
const userRoutes = require("./routes/userroutes");
const listroutes = require("./routes/listingroutes");
const bookingRoutes = require("./routes/bookingRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const app = express();
app.use(express.json());
app.use(cors());
async function mongoconnect() {
    await mongodb();
}
mongoconnect();
app.use("/api/users",userRoutes);
app.use("/api/listing",listroutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/reviews", reviewRoutes);
app.listen(5000,"0.0.0.0",()=>{
    console.log(`server is running on the port ${3000}..`);
});