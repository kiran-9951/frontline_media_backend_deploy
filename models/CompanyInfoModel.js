const mongoose = require("mongoose")
const companySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    file: {
        type: String,
        required: true,
    },
    industry: {
        type: String,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    size: {
        type: Number,
        required: true,
    },
    founded_year: {
        type: Number,
        required: true,
    },
    about: {
        type: String,
        required: true
    },
},
    { timestamps: true }
);

const Company = mongoose.model("Company", companySchema);

module.exports = Company
