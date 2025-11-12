// // const express = require('express');
// import express from "express";
// import home from "./pages/home.js";
// import about from "./pages/about.js";

// const app = express();
// app.get("", (req,res)=>{
//     res.send(home())

// })
// app.get("/about", (req,res)=>{
//     res.send(about())
// })

// app.get("/contact", (req,res)=>{
//     res.send("this is a contact page ")
// })



// app.listen(3200);


// import express from "express";
// import login from "./pages/login.js";
// import home from "./pages/home.js";
// import submit from "./pages/submit.js";

// const app = express();

// app.get("/", (req, res) => {
//     res.send(home())
// })
// app.get("/login", (req, res) => {
//     res.send(login()

//     )
// })

// app.post("/submit", (req, res) => {
//     res.send(submit())
// })
// app.listen(3400);




import express from 'express';
import path from 'path';

const app = express();

app.get("/", (req,res)=>{
    const absPath = path.resolve('view/home.html');
    res.sendFile(absPath)

})

app.get("/login", (req,res)=>{
    const absPath = path.resolve('view/login.html');
    res.sendFile(absPath)

})

app.get("/about", (req,res)=>{
    const absPath = path.resolve('view/about.html');
    res.sendFile(absPath)

})

app.use((req,res)=>{
    const absPath = path.resolve('view/404.html');
    res.status(404).sendFile(absPath)
})
app.listen(3200);