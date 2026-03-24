const bcrypt = require("bcrypt");
const express = require("express");
const {Usermodel,Todomodel} = require("./index2")
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const JWT_SECRET = "yashsingh1234";
const { z } = require("zod");

mongoose.connect("mongodb+srv://yashsingh151105_db_user:AYa3ZVkfjO7AHPnp@cluster0.cjvwdm8.mongodb.net/todo-list-6");
const app = express();

app.use(express.json());

app.post("/signup", async function(req,res){
const requiredBody = z.object({
    email:z.string().min(3).max(100).email(),
    password:z.string().min(3).max(20),
    name:z.string().min(3).max(20)
});
const parsedDatawithSuccess = requiredBody.safeParse(req.body);

if(!parsedDatawithSuccess.success){
    res.json({
        message:"Incorrect format",
        error:parsedDatawithSuccess.error
    })
    return
}

  const email = req.body.email;
  const password = req.body.password;
  const name = req.body.name;
  const Age = req.body.Age;


const hashedPassword = await bcrypt.hash(password,5);
console.log(hashedPassword)
    await Usermodel.create({
        email:email,
        password:hashedPassword,
        name:name,
        Age:Age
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
}) 

if(!user){
    res.status(403).json({
        message:"User does not exist in our db"
    })
    return
}

 const passwordMatch = await bcrypt.compare(password,user.password);

if(passwordMatch){
    const token = jwt.sign({
        id:user._id.toString()
    },JWT_SECRET);

    res.json({
        token : token
    })
}else{
    res.json({
        msg:"Incorrect username and password"
    })
}

});

app.post("/todo",auth,async function(req,res){
const id = req.id;
const Title = req.body.Title;
const Done = req.body.Done;

const todo = await Todomodel.create({
    id : id,
    Title:Title,
    Done:Done
})
res.json({
    id:id,
    Title:Title,
    Done:Done
})
});
app.get("/todo",auth,async function(req,res){
const id = req.id;
const Title = req.Title;
const Done = req.Done;
const todos =  await Todomodel.find({
    id:id,
    Title:Title,
    Done:Done
});
res.json({
    id:id,
    Title:Title,
    Done:Done
});
});

function auth(req,res,next){
    const token = req.headers.token;
    const  decodeddata = jwt.verify(token,JWT_SECRET);

    if(decodeddata){
        req.id = decodeddata.id;
        next();
    }else{
        res.json({
            msg:"Incorrect Credentials"
        })
    }
}
app.listen(3000);