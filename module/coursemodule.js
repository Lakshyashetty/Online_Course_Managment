const mongoose = require("mongoose");

const courseSchema = mongoose.Schema({
    courseName: {
        type: String,
        required: true
    },
    trainerName: {
        type: String,
        required: true
    },
    duration: {
        type: String,
        required: true
    },
    fees: {
        type: Number,
        required: true
    }
}, { timestamps: true });

const courseModel = mongoose.model("course", courseSchema);
module.exports = courseModel;
