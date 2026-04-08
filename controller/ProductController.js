const product = require('../models/Products');

exports.createProduct=async(req,res)=>{
    try {
        console.log("Full Request Body:", req.body);
        console.log("Request Headers:", req.headers);
        
        const { name, prices, desc, category, unit, image } = req.body;
        const imageFile = req.file?`/uploads/${req.file.filename}`:null;
        
        // if (!name || !prices || !desc || !category || !unit || !imageFile) {
        //     return res.status(400).json({msg: "Missing required fields"});
        // }
        
        const newProduct = await product.create({
            name,
            prices,
            desc,
            category,
            unit,
            image:imageFile
        });
        
        return res.status(201).json({msg:"product added", newProduct});
    } catch (error) {
       console.error("Error creating product:", error.message)
       return res.status(500).json({msg: "Error creating product", error: error.message});
    }           
}   
exports.getProducts=async(req,res)=>{
   try
    {   
        const newProducts = await product.find();

        return res.status(200).json({msg:"Products fetched successfully", newProducts});
}
catch (error) {
    console.error(error.message);
}
}
