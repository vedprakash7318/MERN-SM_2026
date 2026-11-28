const express = require('express')
const {createUser,loginUser,getSingleUser,updateUser} = require('../controllers/userController')

const auth = require('../middleware/auth')

const router = express.Router()


router.post('/register',createUser)
router.post('/login',loginUser)
router.get('/get-single-user',auth,getSingleUser)
router.put('/update-profile',auth,updateUser)

module.exports= router