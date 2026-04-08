const express = require('express');

const dotenv = require('dotenv');

const mongoose = require('mongoose');

const cors = require('cors');

const ProductsRoutes = require('./routes/ProductsRoutes');

const path=require('path');

const adminRouter = require('../Backend/routes/adminRouter');
const emailRoutes = require("../Backend/routes/emailRouter")

const cartRoutes =require("./routes/cartRoutes")

const app = express();
dotenv.config();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



// Database Connection
const dbConnection = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Database Connected Successfully");
    } catch (error) {
        console.error(`Database connection error: ${error.message}`);
        process.exit(1);
    }

};

dbConnection();
    // Routes
app.use("/api/products", ProductsRoutes);
app.use("/admin", adminRouter);
app.use("/email",emailRoutes)
app.use("/cart",cartRoutes)

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.get("/", (req, res) => {
    res.send("Welcome to the Product API");
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error("Error:", err.message);
    res.status(err.status || 500).json({ 
        msg: "Server Error", 
        error: err.message 
    });
});


// Server
const PORT = process.env.PORT || 5555;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
