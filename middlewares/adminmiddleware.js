const jwt = require("jsonwebtoken");
const { JWT_ADMIN_SECRET } = require("../config");

function adminmiddleware(req,res,next){
    const token = req.headers.token;
    const decodeddata = jwt.verify(token,JWT_ADMIN_SECRET);
    if(decodeddata){
        req.userId = decodeddata.id;
        next();
    }else{
        res.json({
            message:"your are not signnin"
        })
    }
}

module.exports = {
    adminmiddleware:adminmiddleware
}