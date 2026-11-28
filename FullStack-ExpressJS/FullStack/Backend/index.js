const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const app = express()
const connectDB = require('./config/db')
dotenv.config()
app.use(cors())
app.use(express.json())
connectDB()

const PORT = process.env.PORT || 3000

app.get('/health',(req,res)=>{
    res.status(200).json({message:'Server is running'})
})



const productRouter = require('./routes/productRoutes')
app.use('/api/product',productRouter)

app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
    
})