// config/database.js
const mongoose = require("mongoose");

require("dotenv").config();

const connectDB = () => {
    // REMOVED the options object { useNewUrlParser: true, ... }
    mongoose.connect(process.env.DATABASE_URL)
    .then(() => {
        console.log("DB Connected Successfully");
    })
    .catch((error) => {
        console.log("DB Connection Failed");
        console.error(error);
        process.exit(1);
    });
};

module.exports = connectDB;