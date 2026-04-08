const mongoose = require("mongoose") 

const userschema = new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    otp:String, 
    otpExpires:Date

    }, {timestamps:true})
   

    module.exports = mongoose.model("User",userschema)
