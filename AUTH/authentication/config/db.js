const mongoose = require("mongoose");

const connectdb = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/authentication");
     console.log("MongoDB Connected ✔");
    } catch (error) {
        console.log("error", error)
    }
}

module.exports = connectdb;