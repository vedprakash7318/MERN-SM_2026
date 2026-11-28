const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name:String,
    email:{
        type:String,
        unique:true,
        required:true 
    },
    phone:String,
    password:{
        type:String,
        required:true
    },
    address:String,
    DOB:String,
    PinCode:String
})

module.exports = mongoose.model('Users',userSchema)