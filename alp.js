 const express = require("express");
const{Usermodel,Todomodel} = require("./alp2");
const jwt = require("jsonwebtoken");
const JWT_SECRET = "yashsingh467";
const mongoose = require("mongoose");
 
 mongoose.connect("mongodb+srv://yashsingh151105_db_user:AYa3ZVkfjO7AHPnp@cluster0.cjvwdm8.mongodb.net/Todo-list-5");
 const app = express();
app.use(express.json());
 app.post("/signup",async function (req,res){
   const email = req.body.email;
   const password = req.body.password;
   const name = req.body.name;
   const Age = req.body.Age;

   await Usermodel.create({
        email:email,
        password:password,
        name:name,
        Age:Age
    })

    res.json({
        msg:"you are logged in"
    })
 });
 app.post("/signin",async function (req,res){
  const email = req.body.email;
  const password = req.body.password;

  const user = await Usermodel.findOne({
     email : email,
     password : password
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
        msg:"Incorrect username and password"
    })
  }
 });
app.post("/todo",auth,async function(req,res){
  const id = req.id;
  const Title = req.body.Title;
  const Done = req.body.Done;

  const todo = await Todomodel.create({
    Title:Title,
    Done:Done,
    id:id
  });
  res.json({
    Title:Title,
    Done:Done,
    id:id
  })
});
app.get("/todo",auth,async function(req,res){
const id = req.id;

const todos = await Todomodel.find({
    id:id
});
res.json({
    id:id
})
});
function auth(req,res,next){
    const token = req.headers.token;
    const decodeddata = jwt.verify(token,JWT_SECRET)

    if(decodeddata){
        req.id = decodeddata.id;
        next();
    }else{
        res.json({
            msg:"credentilas are Incorrect"
        })
    }
}
app.listen(3000);