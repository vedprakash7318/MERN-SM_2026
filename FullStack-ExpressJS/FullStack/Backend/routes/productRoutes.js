const express = require('express')
const upload = require('../middleware/upload')

const {createProducts,getAllProducts,getSingleProducts,deleteProduct,updateProducts} = require('../controller/productController')

const router =express.Router()

router.post('/add',upload.single('image'),createProducts)
router.get('/get-all',getAllProducts)
router.get('/get-one/:id',getSingleProducts)
router.delete('/delete/:id',deleteProduct)
router.put('/update/:id',upload.single('image'), updateProducts)

module.exports = router