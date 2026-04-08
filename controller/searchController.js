const product = require("../models/Products")


exports.searchProducts = async (req, res) => {
    try{
        const {search}=req.query;
        if(!search){
            return res.status(400).json({msg:"serach not found"})
        }
        const products = await product.find({
  name: { $regex: new RegExp(search, "i") }
})
        res.status(200).json({search:products})
    }catch(error){
        res.status(500).json({msg:error.message})
    }

}