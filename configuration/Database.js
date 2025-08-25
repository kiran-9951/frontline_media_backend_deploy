const mongoose = require("mongoose");
const Database = () => {
    mongoose.connect("mongodb+srv://kiran:tQ9zoJlntnRXbWFn@appvault.bxgzuq5.mongodb.net/?retryWrites=true&w=majority&appName=appvault")  
    .then(() => {
        console.log("DATABASE SUCCESS"); 
    })
    .catch((error) => {
        console.error("DATABASE FAILED:", error.message);
    });
};

module.exports = Database;