const controller = require('../controller/ProductController');
const express = require('express');
const upload = require('../midleware/imageMiddleware');

const protected = require("../midleware/adminMiddleware")
const searchController = require("../controller/searchController");


const router = express.Router();

// Test Middleware
router.use((req, res, next) => {
    console.log(`${req.method} request to ${req.path}`);
    next();
});

// Get All Products
router.get("/", async (req, res) => {
    try {
        res.send("Fetching all products...");
    } catch (error) {
        res.status(500).json({msg: "Error fetching products", error: error.message});
    }
}); 

// Create Product
router.post("/add-product", protected.adminMiddleware, upload.single('image'), controller.createProduct);
router.get("/show-products", controller.getProducts);
router.get("/search", searchController.searchProducts);


// const router = require('../routes/cartRoutes');
console.log("ProductsRoutes loaded successfully");

module.exports = router;
