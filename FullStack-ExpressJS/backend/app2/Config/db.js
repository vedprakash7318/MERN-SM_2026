const mongoose = require('mongoose')

const connectDB = async()=>{
    try {
        await mongoose.connect(process.env.MongoURL)
        console.log("MongoDb is connected");
        
    } catch (error) {
        console.log(error);   
    }    
}

module.exports = connectDB