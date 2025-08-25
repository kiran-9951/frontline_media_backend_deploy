const mongoose = require("mongoose");
const Database = () => {
    mongoose.connect("mongodb://localhost:27017/companytask")  
    .then(() => {
        console.log("DATABASE SUCCESS"); 
    })
    .catch((error) => {
        console.error("DATABASE FAILED:", error.message);
    });
};

module.exports = Database;