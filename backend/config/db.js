const mongoose = require("mongoose")
const connectDB = () =>{
     mongoose.connect("mongodb://127.0.0.1:27017/logitrack")
    .then(() => console.log("MongoDB connected successfully"))
    .catch(err => console.error(err));
};

module.exports = connectDB;