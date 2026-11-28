const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')

const connectDB = require('./Config/db')

const app = express()
// globle middleware
app.use(cors())
app.use(express.json())

dotenv.config()
connectDB()

const port = process.env.PORT || 3000




//health routes
app.get('/',(req,res)=>{
    res.send('Welcome to the API')
})

const userRoute = require('./routes/userRoutes')
app.use('/api/user',userRoute)





app.listen(port,()=>{
    console.log(`Server is running on ${port}`);
    
})

