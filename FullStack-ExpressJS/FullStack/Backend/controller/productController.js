const Products = require('../model/productModel')
const cloudinary = require('../config/cloudinary')


//create product
const createProducts = async (req, res) => {
    try {
        const { tittle, description, price } = req.body
        
        const result = await cloudinary.uploader.upload(req.file.path,
            {
                folder: 'products'
            }
        )
       const product = await new Products({
            tittle,
            description,
            price,
            image: result.url,
            public_id: result.public_id
        }).save()

        res.status(201).json({message:"Product created Successfully",product,success:true})

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server Error", error })

    }
}


//get all product
const getAllProducts = async(req,res)=>{
    try {
        const products = await Products.find()
        res.status(200).json({message:"Products Found Successfully",products,success:true})
    } catch (error) {
        res.status(500).json({message:"Server Error",error,success:false})
    }
}
// single products
const getSingleProducts = async(req,res)=>{
    try {
        const {id} = req.params
        const product = await Products.findById(id)
        res.status(200).json({message:"Product Found Successfully",product,success:true})
    } catch (error) {
        res.status(500).json({message:"Server Error",error,success:false})
    }
}


// delete 
const deleteProduct = async(req,res)=>{
    try {
        const {id} = req.params
        const product = await Products.findById(id)
        if(!product){
            return res.status(404).json({message:"Product Not Found",success:false})
        }
        await cloudinary.uploader.destroy(product.public_id)
        await Products.findByIdAndDelete(id)
        res.status(200).json({message:"Product Deleted Successfully",success:true})
    } catch (error) {
        res.status(500).json({message:"Server Error",error,success:false})
    }
}




// update products

const updateProducts = async(req,res)=>{
    try {
        const {id} = req.params
        const {tittle,description,price} = req.body
        const product = await Products.findById(id)
        if(!product){
            return res.status(404).json({message:"Product Not Found",success:false})
        }
        let image = product.image
        let public_id = product.public_id

        if(req.file){
            await cloudinary.uploader.destroy(product.public_id)
            const result = await cloudinary.uploader.upload(req.file.path,{
                folder:'products'
            })
            image = result.url,
            public_id = result.public_id
        }
        let updatedProduct=await Products.findByIdAndUpdate(id,{
            tittle,
            description,
            price,
            image,
            public_id
        })
        res.status(200).json({message:"Product Updated Successfully",success:true,updatedProduct})


    } catch (error) {
        console.log(error);
        
        res.status(500).json({message:"Server error",error})
    }
}





module.exports = {createProducts,getAllProducts,getSingleProducts,deleteProduct,updateProducts}