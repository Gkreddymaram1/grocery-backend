const mongoose = require('mongoose');





const category_Enum = [
    "vegetables", "fruits", "food-grains"
];

const unit_Enum = [
    "500 gm", "1kg", "2kg", "5kg"
];

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    prices: {
        type: Number,
        required: true
    },
    desc: {
        type: String,
        required: true
    },
    category: {
        type: String,
        enum: category_Enum,
        required: true
    },
    unit: {
        type: String,
        enum: unit_Enum,
        required: true
    },
    image: {
        type: String
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Product', productSchema);
