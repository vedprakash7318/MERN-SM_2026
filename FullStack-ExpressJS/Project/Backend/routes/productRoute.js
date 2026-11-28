const express = require('express')
const {createProduct,getAllProducts} = require('../controller/productController')
const router = express.Router()
const upload = require('../middleware/upload')
const OnlyAdmin = require('../middleware/OnlyAdmin')
const auth = require('../middleware/auth')


        
router.post('/add',auth,OnlyAdmin,upload.array('productImage',5),createProduct)
router.get('/get-all',getAllProducts)

module.exports = router