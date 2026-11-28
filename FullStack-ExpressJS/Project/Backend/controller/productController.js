const Products = require('../model/productModel')
const cloudinary = require('../config/cloudinary')

const createProduct = async(req,res)=>{
    try {
        const {productName,productDescription,productPrice,productCategory}= req.body
        if(!req.files || req.files.length>5){
            return res.status(400).json({message:"Please upload atleast one image and maximum 5 images"})
        }
        let productImage =await Promise.all(
             req.files.map(async(file)=>{
             const result = await cloudinary.uploader.upload(file.path,{
                folder:"products"
             })
             return {
                image:result.url,
                public_id:result.public_id
             }
        })
        )
        const product = await Products.create({
            productName,
            productDescription,
            productPrice,
            productImage,
            productCategory
        })
        res.status(201).json({message:"Product created Successfully",success:true,product})    
    } catch (error) {
        console.log(error);
        
        res.status(500).json({message:"Server Error",error})
    }
}




const getAllProducts = async(req,res)=>{
    try {
        const products = await Products.find().populate('productCategory')
        res.status(200).json({message:"Products Found",success:true,products})
    } catch (error) {
        res.status(500).json({message:"Server Error",error})
    }
}
module.exports = {createProduct,getAllProducts}