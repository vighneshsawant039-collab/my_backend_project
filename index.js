const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const connectDB = require("./conf/db");
const profileRoutes = require("./routes/profileRoutes");
const jwt = require("jsonwebtoken");

dotenv.config();

const app = express();
app.use(express.json());

// routes
app.use("/api/profile", profileRoutes);

// Quick test login route that returns a JWT for testing purposes
const createToken = (userId) => {
  const id = mongoose.Types.ObjectId.isValid(userId)
    ? userId
    : new mongoose.Types.ObjectId().toHexString();
  return jwt.sign({ userId: id }, process.env.JWT_SECRET || "testsecret", {
    expiresIn: "1h",
  });
}

app.post("/login-test", (req, res) => {
  try {
    const { userId } = req.body || {};
    const token = createToken(userId);
    return res.status(200).json({ success: true, token });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to generate token", error: error.message });
  }
});

app.get("/login-test", (req, res) => {
  try {
    const token = createToken(req.query.userId);
    return res.status(200).json({ success: true, token });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to generate token", error: error.message });
  }
});

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server Running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to start server:", error.message || error);
    process.exit(1);
  });