const express = require('express')
const cors = require('cors')
const dotenv =require('dotenv')
const connectDB = require('./config/db')
dotenv.config()
connectDB()
const app = express()
app.use(cors())
app.use(express.json())
app.get('/health',(req,res)=>{
    res.json("I am comming from backend 😀")
})

// routes
const userRouter = require('./routes/userRoute')
app.use('/api/user',userRouter)


const PORT = process.env.PORT || 3000
app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
    
})