

const User = require("../models/User");
const jwt = require("jsonwebtoken")

const { generateotp } = require("../email/generateotp");
const { sendOtpEmail } = require("../email/Send-otp");

exports.sendOtp = async (req, res) => {
  try {

    const { name, email } = req.body;

    if (!email) {
      return res.status(400).json({ msg: "Email required" });
    }

    let user = await User.findOne({ email });

    // create user if not exists
    if (!user) {
      user = await User.create({ name, email });
    }

    const otp = generateotp();

    user.otp = otp;
    user.otpExpires = Date.now() + 10 * 60 * 1000;

    await user.save();

    await sendOtpEmail(email, otp);

    res.status(200).json({
      success: true,
      message: "OTP sent to your email",
      name
    });

  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// verify-otp
exports.VerifyOtp = async(req,res)=>{
  try{
   const { email, otp } = req.body;
    if(!email|| !otp){
      return res.status(400).json({msg:"email and otp req"})
    }
    const user = await User.findOne({email})
    if(!user){
      return res.status(400).json({msg:"user not Found"})
    }
    if (!user.otp || user.otp !== otp){
   return res.status(400).json({msg:"Inavalid otp"})
    }
    if(user.otpExpires < Date.now()){
       return res.status(400).json({msg:"otp expired"})
    }
    user.otp= undefined
    user.otpExpires = undefined;
    await user.save()
    const token = jwt.sign(
      {_id:user._id,email:user.email},process.env.JWT_SECRET,{expiresIn:"1d"}
    )
    res.json({
      success:true,token
    })

  } catch(error){
  res.status(500).json({ msg: error.message });
  }
}