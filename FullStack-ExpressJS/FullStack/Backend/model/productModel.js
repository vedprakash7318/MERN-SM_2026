const mongoose = require('mongoose')


const productSchema = new mongoose.Schema({
    tittle:{
        type:String,
    },
    description:{
        type:String,
    },
    price:{
        type:Number,
    },
    image:String,
    public_id:String
})

module.exports = mongoose.model('Products',productSchema)