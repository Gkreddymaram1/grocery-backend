const Admin = require('../models/Admin');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.adminRegister = async (req, res) => {
    try {
        const { name, email, password } = req.body; 
        const adminRecord = await Admin.findOne({ email });
        if(adminRecord){
            return res.status(550).json({ message: 'Admin already exists' });
        }
        const hashedassword =await bcrypt.hash(password,10)
        const admin = await Admin.create({
            name,email,password:hashedassword
        });
        res.status(201).json({ message: 'Admin registered successfully', admin });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
exports.adminLogin = async (req,res)=>{
try{
    const {email,password} = req.body;

    const admin = await Admin.findOne({email});

    if(!admin){
        return res.status(404).json({message:"Admin not found"});
    }
    const adminPassword = await bcrypt.compare(password,admin.password);
    if(!adminPassword){
        return res.status(400).json({message:"Invalid password"});
    }
    const token = jwt.sign({id:admin._id},process.env.JWT_SECRET,{expiresIn:"1d"});
    res.status(200).json({message:"Admin login successful",token});
}catch(error){
    res.status(500).json({message:error.message});
}
}