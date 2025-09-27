// // import express from "express";
// const express = require("express");
// let server = express();

// server.get("/",(req,res) =>{
//     res.json("Hello World");
// })

// server.get("/health",(req,res) =>{
//     res.json("ok,server is up and running..");
// })


// server.get("/electronic",(request,response)=>{
//     response.sendFile("./main.html",{root:__dirname});
// });

// server.get("/mobile",(request,response)=>{
//     response.sendFile("./mobile.html",{root:__dirname});
// });


// server.listen(3000,() =>{
//     console.log("Server started on port 3000");
// })



const express = require('express');
const path = require('path');
const server = express();



server.get("/electronic", (req, res) => {
  res.sendFile(path.join(__dirname, 'main.html'));
});

server.get("/mobile", (req, res) => {
  res.sendFile(path.join(__dirname, 'mobile.html'));
});

server.get("/laptop", (req, res) => {
  res.sendFile(path.join(__dirname, 'laptop.html'));
});


server.get("/headphone", (req, res) => {
  res.sendFile("./headphone.html",{root: __dirname})
});

server.get("/watch", (req, res) => {
  res.sendFile("./watch.html",{root: __dirname})
});

server.get("/speaker", (req, res) => {
  res.sendFile("./speaker.html",{root: __dirname})
});

server.get("/tablet", (req, res) => {
  res.sendFile("./tablet.html",{root: __dirname})
});

server.listen(9800, () => {
  console.log("Server running on http://localhost:9800");
});

