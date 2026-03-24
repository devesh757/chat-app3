const Router = require("express");
const { usermiddleware } = require("../middlewares/usermiddleware");
const {CourseModel,purchaseModel} = require("../coursedb");
const courseRouter = Router();


courseRouter.post("/purchase",usermiddleware,async function(req,res){
const userId = req.userId;
const courseId = req.body.courseId;

await purchaseModel.create({
 userId,
 courseId
})
res.json({
    message:"you have successfully bought the course"
})
});
courseRouter.get("/preview",async function(req,res){
    
     const courses = await CourseModel.find({});
 res.json({
    courses
 })
});


module.exports = {
    courseRouter:courseRouter
}
