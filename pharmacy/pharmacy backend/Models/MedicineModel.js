const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
    name:
     { type: String,
         required: true },
    price: 
    { type: Number,
         required: true },
    quantity:
     { type: Number,
         required: true },
    expiryDate:
     { type: Date,
         required: true },
    image:
     { type: String,
         default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Medicine', medicineSchema);