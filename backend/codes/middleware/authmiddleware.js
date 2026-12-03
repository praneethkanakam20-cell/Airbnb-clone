const jwt = require("jsonwebtoken");
const User = require("../models/user");
async function auth(req,res,next) {
    try{
        const authheader = req.headers.authorization;
        if (!authheader || !authheader.startsWith("Bearer ")){
            return res.status(401).json({
                message : "Un-authorized access"
            });
        }
        const token = authheader.split(" ")[1];
        const decoded = jwt.verify(
            token,process.env.JWT_SECRET
        );
        const user = await User.findById(decoded.id).select("-password");
        if (!user){
            return res.status(401).json({
                message : "User not found"
            });
        }
        req.user = user;
        next();
    }catch(error){
        console.log(error);
        res.status(401).json({
            message : "Invalid authorization"
        });
    }
}
module.exports=auth;