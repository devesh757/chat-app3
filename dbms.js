const express = require("express");
const{Usermodel,Todomodel} = require("./dbmse")
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const JWT_SECRET = "yashsingh1234";

 mongoose.connect("mongodb+srv://yashsingh151105_db_user:AYa3ZVkfjO7AHPnp@cluster0.cjvwdm8.mongodb.net/Todo-list-4")
const app = express();

app.use(express.json());

app.post("/signup",async function(req,res){
const email = req.body.email; 
const name = req.body.name;
const password = req.body.password;
const Age = req.body.Age;

await Usermodel.create({
    email:email,
    password:password,
    name:name
})
res.json({
    msg:"you are logged in"
})
});

app.post("/signin",async function(req,res){
 const email = req.body.email;
 const password = req.body.password;

 const user = await Usermodel.findOne({
    email:email,
    password:password
 })
 if(user){
    const token = jwt.sign({
        id:user._id.toString()
    },JWT_SECRET);
    res.json({
        token:token
    })
 }else{
    res.status(403).json({
        msg:"Invalid username and password"
    })
 }
});
app.post("/todo",auth,async function(req,res){
 const id = req.id;
 const Title = req.body.Title;
 const Done = req.body.Done

 await Todomodel.create({
    id:id,
    Title:Title,
    Done:Done
 })
 res.json({
    id:id,
    Title:Title,
    Done:Done
 })
});
app.get("/todos",auth,async function(req,res){
 const id = req.id;
 
 const todos = await Todomodel.find({
      id
 })

 res.json({
    id:id
 })
});

function auth(req,res,next){
    const token = req.headers.token;
    const decodeddata = jwt.verify(token,JWT_SECRET);

    if(decodeddata){
        req.id =  decodeddata.id,
        next();
    }else{
        res.status(403).json({
            msg:"Incorrect credentials"
        })
    }
}

app.listen(3000);