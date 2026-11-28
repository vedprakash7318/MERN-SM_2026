const mongoose = require('mongoose')


const orderSchema = new mongoose.Schema({
    productId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Products",
    },
    totalAmount:Number,
    razorpayOrderId:String,
    paymentId:String,
    name:String,
    email:String,
    address:String,
    status:{
        type:String,
        default:"pending"
    },
},{timestamps:true})


module.exports = mongoose.model('Orders',orderSchema)