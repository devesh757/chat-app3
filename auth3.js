const express = require("express");
const jwt = require("jsonwebtoken");
const JWT_SECRET = "appone";
const app = express();

const users = [];
app.use(express.json());

app.post("/signup",(req,res)=>{
 const username = req.body.username;
 const password = req.body.password;

   users.push({
    username:username,
    password:password
   }) 

   res.json({
     msg:" you are signed up"
   })
});

app.post("/signin",(req,res)=>{
  const username = req.body.username;
  const password = req.body.password;

  const user = users.find(user=>user.username == username && user.password == password);
 if(user){
    const token = jwt.sign({
        username:username
    },JWT_SECRET)
    res.json({
        token : token
    })
 }else{
    res.json({
        msg:"invalid username and password"
    })
 }
})

app.get("/me",(req,res)=>{
  const token = req.headers.token;
  const decodededinfo = jwt.verify(token,JWT_SECRET);
  const username = decodededinfo.username;

  const founduser = users.find(founduser=>founduser.username == username )
  if(founduser){
    res.json({
        username : founduser.username,
        password : founduser.password
    })
  }else{
    res.json({
        msg:"invalid token"
    })
  }
})
app.listen(3000);