const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
    customer: 
    { type: mongoose.Schema.Types.ObjectId,
         ref: 'User',
          required: true },
    subject:
     { type: String,
         required: true },
    description:
     { type: String,
         required: true },
    reply:
     { type: String,
         default: '' },
    status: 
    { type: String,
         enum: ['Open', 'Resolved'], default: 'Open' }
}, { timestamps: true });

module.exports = mongoose.model('Complaint', complaintSchema);