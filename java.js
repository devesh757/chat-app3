const bcrypt = require("bcrypt");
const express = require("express");
const {Usermodel,Todomodel} = require("./java2");
const jwt = require("jsonwebtoken");
const JWT_SECRET = "yashsingh12323";
const { z } = require("zod");
const mongoose = require("mongoose");
const app = express();

mongoose.connect("mongodb+srv://yashsingh151105_db_user:AYa3ZVkfjO7AHPnp@cluster0.cjvwdm8.mongodb.net/todo-model-7");

app.use(express.json());

app.post("/signup",async function(req,res){
const requiredBody = z.object({
    email:z.string().min(3).max(100).email(),
    password:z.string().min(3).max(100),
    name:z.string().min(3).max(100)
})
const parsedDatawithSuccess = await requiredBody.safeParse(req.body);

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

const hashedPassword = await bcrypt.hash(password,5);

await Usermodel.create({
    email:email,
    password:hashedPassword,
    name:name
});
res.json({
    message:"you are logged in"
})
});

app.post("/signin",async function(req,res){
 const email = req.body.email;
 const password = req.body.password;

const user = await Usermodel.findOne({
    email:email
});

if(!user){
    res.json({
        message:"user not found in db"
})
    return
}

const hashedPassword = await bcrypt.compare(password,user.password);
if(hashedPassword){
    const token = jwt.sign({
        id:user._id.toString
    },JWT_SECRET)

res.json({
    token:token
})
}else{
    res.json({
        message:"Incorrect Credentials"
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
    id:id,
    Title:Title,
    Done:Done
})
});

app.get("/todo",auth,async function(req,res){
const id = req.id;
const Title = req.body.Title;
const Done = req.body.Done;

const todos = await Todomodel.find({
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
function auth(req,res,next){
    const token = req.headers.token;
    const DecodedData = jwt.verify(token,JWT_SECRET);

    if(DecodedData){
        req.id = DecodedData.id;
        next();
    }else{
        res.json({
            message:"Incorrect Credentials"
        })
    }
}

app.listen(3000);
