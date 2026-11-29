const jwt = require("jsonwebtoken");
async function auth(req,res,next) {
    try{
        const authheader = req.headers.authorization;
        if (!authheader || !authheader.startsWith("Bearer ")){
            res.status(401).json({
                message : "Un-authorized access"
            });
        }
        const token = authheader.split(" ")[1];
        const decoded = jwt.verify(
            token,process.env.JWT_SECRET
        );
        req.user = decoded;
        next()
    }catch(error){
        console.log(error);
        res.status(401).json({
            message : "Invalid authorization"
        });
    }
}
module.exports=auth;