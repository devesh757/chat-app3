const express = require("express");
const jwt = require("jsonwebtoken");
const JWT_SECRET = "appone";
const app = express();

const users = [];
app.use(express.json());

function logger(req,res,next){
   console.log(req.method + "request come");
   next();
}

app.get("/",function(req,res){
    res.sendFile(__dirname + "/public/auth.html");
})

app.post("/signup",logger,function(req,res){
    const username = req.body.username;
    const password = req.body .password;

    users.push({
        username:username,
        password:password
    })

    res.json({
        msg:"you are signed up"
    })

});

app.post("/signin",logger,function(req,res){
   const username = req.body.username;
   const password = req.body.password;

   const user = users.find(user=>user.username == username && user.password == password)
   if(user){
    const token = jwt.sign({
        username:username
    },JWT_SECRET)
    res.json({
        token : token
    })
   }else{
    res.json({
        msg:" invalid username and password "
    })
   }
});

function auth(req,res,next){
    const token = req.headers.token;
    const decodeddata = jwt.verify(token,JWT_SECRET);

    if(decodeddata.username){
        req.username = decodeddata.username;
        next()
    }else{
        res.json({
            msg:"credentials are incorrect"
        })
    }
}

app.get("/me",logger,auth,function(req,res){
//   const token = req.headers.token;
//   const decodedusername = jwt.verify(token,JWT_SECRET);
//   const username = decodedusername.username ;
const currentusername = req.username;

  const user = users.find(user=>user.username  == currentusername );
  if(user){
    res.json({
        username : user.username,
        password:user.password
    })
}
});
//   }else{
//     res.json({
//         msg:"credentials are incorrect"
//     })
//   }
// });


app.listen(3000);