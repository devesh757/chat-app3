const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const User = new Schema({
    email:String,
    pasword:String,
    name:String,
    Age:Number
});

const Todo = new Schema ({
    Title:String,
    Done:Boolean,
    id:ObjectId
});

const Usermodel = mongoose.model("user",User);
const Todomodel = mongoose.model("todo",Todo);

module.exports = {
    Usermodel,
    Todomodel
}