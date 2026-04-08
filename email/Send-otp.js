const nodemailer =require("nodemailer")
const dotEnv = require("dotenv")

dotEnv.config()

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // Use true for port 465, false for port 587
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  }, 
});
exports.sendOtpEmail = async(email,otp)=>{

  await transporter.sendMail({
    from: `"otp verfication" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Your OTP code",
    
    html: `<h2> your OTP is: ${otp} </h2> <p> Valid for 10 mintes only </p> `
  });
}