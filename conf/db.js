const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

const mongoURL = process.env.MONGO_URL || process.env.MONGODB_URI;

const connectDB = async () => {
  if (!mongoURL) {
    console.error("Missing MongoDB connection string. Set MONGO_URL in your .env file.");
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoURL);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error.message || error);
    process.exit(1);
  }
};

module.exports = connectDB;
