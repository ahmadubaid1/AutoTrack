const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
    car: {
        type: String,
        required: true
    },
    service: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    mileage: {
        type: Number,
        required: true
    },
    cost: {
        type: Number,
        required: true
    },
    notes: {
        type: String
    }
});

module.exports = mongoose.model('Service', serviceSchema);