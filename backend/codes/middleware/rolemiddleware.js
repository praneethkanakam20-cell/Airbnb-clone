async function rolemiddleware(...allowedrole) {
    return (req,res,next)=>{
        if (!req.user){
            return res.status(401).json({
                message : "You are not loged in"
            });
        }
        if (!allowedrole.includes(req.user.role)){
            return res.status(403).json({
                message : "ypu do not have permission"
            });
        }
        next();
    };
}
module.exports=rolemiddleware;