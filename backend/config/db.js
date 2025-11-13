const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/pizzapetes");
    console.log("🍃 MongoDB CONNECTED");
  } catch (err) {
    console.error("❌ Erreur MongoDB : ", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;