const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const {
  createProfile,
  getAllProfiles,
  getMyProfile,
  updateProfile,
} = require("../controller/profileController");

const router = express.Router();

// POST: Create or update profile (Protected)
router.post("/", authMiddleware, createProfile);

// PUT: Update user profile (Protected)
router.put("/", authMiddleware, updateProfile);

// GET: Fetch all profiles (Protected)
router.get("/all", authMiddleware, getAllProfiles);

// GET: Fetch user's own profile (Protected)
router.get("/", authMiddleware, getMyProfile);

module.exports = router;
