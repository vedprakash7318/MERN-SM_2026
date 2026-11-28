const cloudinary = require('../config/cloudinary')
const Category = require('../model/categoryModel')

const createCategory = async(req,res)=>{
    try {
        const {categoryName} = req.body
        const image = req.file.path
        const result = await cloudinary.uploader.upload(image,
        {
            folder:"category"
        })
        let slug = req.body.categoryName.toLowerCase().replaceAll(' ','-')
        await Category.create({
            categoryName,
            image:result.secure_url,
            public_id:result.public_id,
            slug:slug
        })
        res.status(201).json({message:"Category Created Successfuly",success:true})
        
    } catch (error) {
        console.log(error);
        
        res.status(500).json({message:"Server Error",error})
    }
}

const getAllCategory = async(req,res)=>{
    try {
        const category = await Category.find()
        res.status(200).json({message:"Category Fetched Successfuly",success:true,category})
    } catch (error) {
        res.status(500).json({message:"Server Error",erro})
    }
}





module.exports = {createCategory,getAllCategory}