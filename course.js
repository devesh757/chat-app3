// require('dotenv').config();
// console.log(process.env.MONGO_URL);

const express = require("express");
const mongoose = require("mongoose");
const app = express();

const{userRouter} = require("./routes/user");
const{adminRouter} = require("./routes/admin");
const{courseRouter} = require("./routes/course2");

app.use(express.json());

app.use("/api/v1/user",userRouter);
app.use("/api/v1/admin",adminRouter);
app.use("/api/v1/course",courseRouter);

async function main(){
 await mongoose.connect("mongodb+srv://yashsingh151105_db_user:AYa3ZVkfjO7AHPnp@cluster0.cjvwdm8.mongodb.net/coursera-1");
app.listen(3001);
console.log("listening on port 3001");
};

main();