const express = require("express");
const {UserModel,TodoModel} = require("./gb");
const jwt = require("jsonwebtoken");
const JWT_SECRET = "yashsingh234";
const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://yashsingh151105_db_user:AYa3ZVkfjO7AHPnp@cluster0.cjvwdm8.mongodb.net/todo-list-1")
const app = express();
app.use(express.json());

app.post("/signup", async function(req,res){
  const email = req.body.email;
  const password = req.body.password;
  const name = req.body.name;
  const age = req.body.age;

  await UserModel.create({
    email: email,
    password : password,
    name : name
  })
   res.json({
    message : "you are logged in"
   })
});

app.post("/signin",async function(req,res){
const email = req.body.email;
const password = req.body.password;

  const user =  await UserModel.findOne({
    email : email,
    password : password
  })

  if(user){
    const token = jwt.sign({
        id:user._id.toString()
        
    },JWT_SECRET)

    res.json({
     token : token
    })
  }else {
    res.status(403).json({
        message:"Incorrect credentials"
    })
  }
});
app.post("/todo",auth,async function(req,res){
const userId= req.userId;
const title = req.body.title;
const done = req.body.done;

 await TodoModel.create({
 userId: userId,
 title: title,
  done:done
 })

res.json({
   message:"todomodel created"
})
  
});
app.get("/todos",auth,async  function(req,res){
const userId = req.userId;

const todos =  await TodoModel.find({
  userId
});
res.json({
  mesage:"todomodel created"
})
});

function auth(req,res,next){
const token = req.headers.token;
const decodeddata = jwt.verify(token,JWT_SECRET);

if(decodeddata){
  req.userId= decodeddata.id;
  next();
}else{
  res.status(403).json({
    message:"credentials Incorrect"
  })
}

}
app.listen(3000);