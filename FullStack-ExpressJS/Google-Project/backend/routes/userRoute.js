const express = require('express')
const {registerUser,googleLogin} = require('../controller/userController')
const router = express.Router()

router.post('/register',registerUser)
router.post('/g-login',googleLogin)

module.exports = router
