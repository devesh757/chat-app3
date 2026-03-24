
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const ObjectId = mongoose.Types.ObjectId;

const AdminSchema = new Schema({
 email:{type:String,unique:true},
 password:String,
 firstname:String,
 lastname: String,
});

const UserSchema = new Schema({
email:{type:String,unique:true},
password:String,
firstname:String,
lastname:String
});

const courseSchema = new Schema({
    Title:String,
    Description:String,
    ImageUrl:String,
    Price:Number,
    creatorId : ObjectId
});

const purchaseSchema = new Schema({
    userId:ObjectId,
    courseId:ObjectId
});
const userModel = mongoose.model("user",UserSchema);
const AdminModel = mongoose.model("admin",AdminSchema);
const CourseModel = mongoose.model("Course",courseSchema);
const purchaseModel = mongoose.model("purchase",purchaseSchema)


module.exports = {
    userModel,
    AdminModel,
    CourseModel,
    purchaseModel
}