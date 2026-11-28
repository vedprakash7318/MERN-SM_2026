const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const middleware = require('./middleware')
const PORT = 4000
const server = express()
server.use(cors())
server.use(express.json())

// route based middleware 


server.get('/',(req,res)=>{
    res.send("Home Page")
})
server.get('/getuser',middleware,(req,res)=>{
    res.send("Hello")
})

server.listen(PORT,()=>{
    console.log("Server is running");
    
})
