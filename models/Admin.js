const mangoose = require('mongoose');

const adminSchema = new mangoose.Schema({
    name: {
        type: String,   
        required: true
    },
    email: {
        type: String,   
        required: true,
        unique: true
    },
    password: {
        type: String,   
        required: true
    },
})
module.exports = mangoose.model('Admin', adminSchema);