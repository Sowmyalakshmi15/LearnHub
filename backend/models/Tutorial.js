const mongoose = require("mongoose");

const tutorialSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    level: {
        type: String,
        enum: ["Beginner", "Intermediate", "Advanced"],
        required: true
    },
    description: {
        type: String
    }
});

module.exports = mongoose.model("Tutorial", tutorialSchema);
