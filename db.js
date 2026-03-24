const express = require("express");
const jwt = require("jsonwebtoken");
const JWt_SEWCRET = "yash1234";
const app = express();
 
const users = [];
app.use(express.json());
function loggers(req,res,next){
    console.log(req.method + "request come")
    next();
}
app.get("/",function(req,res){
    console.log(__dirname + "public2/auth2.html" )
})
app.post("/signup",loggers,function(res,req){
    username = req.body.username;
    password = req.body.password;

    users.push({
       username : username,
        password : password
    })

    res.json({
        msg:"your successfully signed up"
    })
})

app.post("/signin",loggers,function(req,res){
    username = req.body.username;
    password = req.body.password;

    const user = users.find(user=>user.username == username && user.password == password);
    if(user){
        const token = jwt.sign({
            username
        },JWT_SECRET)
        res.json({
            token : token
        })
    }else{
        res.json({
            msg:"invalid usernama and password"
        })
    }
})

function auth(req,res,next){
    const token = req.headers.token;
    const decodedusername = jwt.verify(token,JWT_SECRET);

    if(decodedusername){
        req.username = decodedusername.username;
        next()
    }else{
        res.json({
            msg:"credentials are wrong"
        })
    }
}
app.get("/me",loggers,auth,function(req,res){
 const currentusername = req.username;

 const founduser = users.find(founduser=>founduser.username == currrentusername);
 if(founduser){
    res.json({
    username:founduser.username,
    password:founduser.password
    })
 }
});
app.listen(3000);