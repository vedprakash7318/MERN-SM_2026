const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const PORT = 4000
const server = express()
server.use(cors())
server.use(express.json())

// middleware 
server.use((req,res,next)=>{
    console.log("Middleware is running");
    next()
})

server.get('/',(req,res)=>{
    res.send("Home Page")
})
server.get('/getuser',(req,res)=>{
    res.send("Hello")
})

server.listen(PORT,()=>{
    console.log("Server is running");
    
})
