const jwt = require("jsonwebtoken");
const {JWT_USER_SECRET} = require("../config");
function usermiddleware(req,res,next){
    const token = req.headers.token;
    const decodeddata = jwt.verify(token,JWT_USER_SECRET);

if(decodeddata){
    req.userId = decodeddata.id;
    next();
}else(
    res.json({
        message:"you are not signnin"
    })
)
}

module.exports = {
    usermiddleware:usermiddleware
}