const Router = require("express");
const { AdminModel,CourseModel } = require("../coursedb");
const jwt = require("jsonwebtoken");
const { JWT_ADMIN_SECRET } = require("../config");
const { adminmiddleware } = require("../middlewares/adminmiddleware");
const adminRouter = Router();

adminRouter.post("/signup",async function(req,res){
const email = req.body.email;
const password = req.body.password;
const firstname = req.body.firstname;
const lastname = req.body.lastname;
  
 await AdminModel.create({
email:email,
password:password,
firstname:firstname,
lastname:lastname
});
res.json({
    message:"you are logged in"
})
});

adminRouter.post("/signin",function(req,res){
const email = req.body.email;
const password = req.body.password;

const admin = AdminModel.findOne({
    email:email
});
if(admin){
    const token = jwt.sign({
        id:admin._id
    },JWT_ADMIN_SECRET);
    res.json({
        token:token
    })
}else{
    res.json({
        message:"username and password are incorrect"
    })
}
});
adminRouter.post("/course",adminmiddleware, async function(req,res){
    const adminId = req.userId;
     
    const {Title,Description,ImageUrl,Price,} = req.body;
 
 const course = await CourseModel.create({
    Title:Title,
    Description:Description,
    ImageUrl: ImageUrl,
    Price: Price,
    creatorId: adminId
})
res.json({
    message:"course created",
    courseId:course._id
})
});

adminRouter.put("/course",adminmiddleware,async function(req,res){
 const adminId = req.userId;
 

  const { Title,Description,ImageUrl,Price,courseId } = req.body;
const course =  await CourseModel.updateOne({
    _id: courseId,
    creatorId: adminId
 },{
    Title:Title,
    Description:Description,
    ImageUrl:ImageUrl,
    Price:Price
 })
 res.json({
    message:"course updated",
    courseId:course._id
 })

});
adminRouter.get("/",adminmiddleware,async function(req,res){
const  adminId = req.userId;

const course = await CourseModel.find({
    creatorId: adminId
});
res.json({
    message:"these are the courses",
    course
})
});
module.exports = {
    adminRouter:adminRouter
}