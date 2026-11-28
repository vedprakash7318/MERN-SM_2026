const express = require('express')
const { createCategory,getAllCategory } = require('../controller/categoryController')
const router = express.Router()
const auth = require('../middleware/auth')
const upload = require('../middleware/upload')
const OnlyAdmin = require('../middleware/OnlyAdmin')

router.post('/add',auth,OnlyAdmin,upload.single('image'),createCategory)
router.get('/get-all',auth,getAllCategory)
module.exports = router