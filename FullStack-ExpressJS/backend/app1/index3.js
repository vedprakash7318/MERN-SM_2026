const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const PORT = 4000
const server = express()
server.use(cors())
server.use(express.json())
const url= 'mongodb://localhost:27017/empDbs'
const connectDB=async()=>{
    try {
        await mongoose.connect(url)
        console.log("MongoDb is connected");
        
    } catch (error) {
        console.log(error);
        
    }
}
connectDB()

const Employees = mongoose.model('Employees',{
    name:String,
    email:String,
    phone:Number,
})



// const EmployeeSchema = mongoose.Schema({
//     name:String,
//     email:String,
//     phone:Number,
// })
// const Employee = mongoose.model('Employee',EmployeeSchema)


server.post('/add',async(req,res)=>{
    try {
        // const data = req.body
        const data = await Employees.create(req.body)
        res.json({message:"Data saved",response})
    } catch (error) {
        console.log(error);
        res.json({message:"Server Error",error})
    }
})

server.listen(PORT,()=>{
    console.log("Server is running");
    
})
