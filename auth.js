const express = require("express");
const app = express();

const users = [];
app.use(express.json());

function generatetoken(){
    let options = [ 'a','b','c','d','e','f','g','h','i','j','k','l','m',
        'n','o','p','q','r','s','t','u','v','w','x','y','z','0','1','2','3',
        '4','5'
    ];

let token = "";
for(let i = 0;i<32;i++){
    token = token + options[Math.floor(Math.random()* options.length)];
}
return token;
}

app.post("/signup",(req,res)=>{
const username = req.body.username;
const password = req.body.password;

// if (users.find(u=>u.username == username)){
//     res.json({
//         message : "you are already signup"
//     })
//     return
// }
users.push({
    username : username,
    password : password
})
res.json({
    msg : "you are signup"
})
console.log(users);
});

app.post("/signin",(req,res)=>{
    const username = req.body.username ;
    const password = req.body.password;

    let founduser = null;

    for(let i = 0;i<users.length;i++){
        if(users[i].username == username && users[i].password == password){
            founduser = users[i];
        }
    }

    if(founduser){
        const token = generatetoken();
        founduser.token = token;
        res.json({
            token : token
        })
    }else {
        res.status(404).send({
            msg : "invalid username or password"
        })
    }
    console.log(users);
});

app.get("/me",(req,res)=>{
//     const token = req.headers.token;
//     const user = users.find(user=>user.token == token)
//     if(user){
//         res.json({
//             username : user.username,
//             password : user.password
//         })
//     }else{
//         res.json({
//             msg:"invalid token"
//         })
//     }
// })
const token = req.headers.token;
let founduser = null;

for(let i = 0;i<users.length;i++){
    if(users[i].token == token){
        founduser = users[i];
    }
}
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
});
app.listen(3000);