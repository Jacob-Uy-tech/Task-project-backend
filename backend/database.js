const mongoose = require("mongoose");

const connectDB = async function () {
  try {
    const con = await mongoose.connect(process.env.MONGODB_URL);
    console.log(`MongoDB connected: ${con.connection.host}`);
  } catch (error) {
    console.log(`MongoDB connection faile: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
