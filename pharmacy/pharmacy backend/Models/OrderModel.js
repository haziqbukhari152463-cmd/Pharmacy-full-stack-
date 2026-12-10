const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    customer:
     { type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', required: true },
    items: [
        {
            medicine: 
            { type: mongoose.Schema.Types.ObjectId,
                 ref: 'Medicine' },
            name: String,
            quantity:
             { type: Number,
                 required: true },
            price:
             { type: Number,
                 required: true }
        }
    ],
    totalAmount:
     { type: Number,
         required: true },
    shippingAddress: 
    { type: String,
         required: true },
    contactNumber:
     { type: String,
         required: true },
    status: 
    { type: String,
         enum: ['Pending', 'Processed', 'Delivered', 'Cancelled'], default: 'Pending' }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);