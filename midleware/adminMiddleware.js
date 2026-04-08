const jwt =require('jsonwebtoken')

const dotEnv = require('dotenv');
dotEnv.config();

exports.adminMiddleware = (req,res,next)=>{

   const token =req.headers.authorization?.split(" ")[1]
 if(!token){
    return res.status(401).json({message:"token is missing or invalid"})
 } try{
    const decoded = jwt.verify(token,process.env.JWT_SECRET)
    req.adminId = decoded.adminid;
    next(); 
 } catch(error){
    return res.status(404).json({message:"invalid token"})
 }
}