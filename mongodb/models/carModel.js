const mongoose = require("mongoose");

const CarSchema = new mongoose.Schema({
    model: {
        type: String,
        required: true,
    },
    horsepower: {
        type: Number,
        required: true,
    },
    weight: {
        type: String,
        required: true,

    },
    price: {
        type: Number,
        required: true,
    },
    id: {
        type: String,
        required: true,
        unique: true
    }
});

module.exports = mongoose.model("car", CarSchema)
