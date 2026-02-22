const express = require('express')
const authController = require('../controllers/auth.controller') 

// user routers
const router = express.Router()

router.post('/register', authController.userRegister) 
router.post("/login", authController.userLogin)

module.exports = router