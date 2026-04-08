const emailController = require("../controller/emailController")
const express =require('express')

const router =express.Router()
router.post("/send-otp",emailController.sendOtp)
router.post("/verify-otp",emailController.VerifyOtp)
module.exports = router