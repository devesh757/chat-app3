const Router = require("express");
const{userModel,CourseModel,purchaseModel} = require("../coursedb");
const jwt = require("jsonwebtoken");
const { JWT_USER_SECRET }= require("../config");
const {usermiddleware} = require("../middlewares/usermiddleware");
const userRouter = Router();

userRouter.post("/signup",async function(req,res){
const email = req.body.email;
const password = req.body.password;
const firstname = req.body.firstname;
const lastname = req.body.lastname;

 await userModel.create({ 
 email:email,
 password:password,
 firstname:firstname,
 lastname:lastname
});

res.json({
    message:"you are signedup"
});
res.json({
    message:"you are logged in"
})
});

userRouter.post("/signin",function(req,res){
const email = req.body.email;
const password = req.body.password;

const user = userModel.findOne({
    email:email,
    password:password

});
if(user){
    const token = jwt.sign({
        id:user._id
    },JWT_USER_SECRET)
    res.json({
        token:token
    })
}else{
    res.json({
        message:"username and password are Incorrect"
    })
}
});

userRouter.get("/purchases",usermiddleware,async function(req,res){
const userId = req.userId;
  const purchases = await purchaseModel.find({
    userId,
 });
 
 const purchasescourse = await CourseModel.find({
    _id:{ $in: purchases.map(x => x.courseId)}
    
 })

 res.json({
    purchases,
    purchasescourse
 })
});
module.exports = {
    userRouter:userRouter
}