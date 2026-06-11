const Profile = require("../models/profileModel");
require("../models/userModel");

// POST: Create or update profile
const createProfile = async (req, res) => {
  try {
    const { name, rollNumber, class: className, department, teacher, phoneNumber } = req.body;
    const userId = req.userId;

    // Validate required fields
    if (!name || !rollNumber || !className || !department || !teacher || !phoneNumber) {
      return res.status(400).json({
        success: false,
        message: "All fields are required: name, rollNumber, class, department, teacher, phoneNumber",
      });
    }

    // Check if profile already exists for this user
    let profile = await Profile.findOne({ userId });

    if (profile) {
      // Update existing profile
      profile.name = name;
      profile.rollNumber = rollNumber;
      profile.class = className;
      profile.department = department;
      profile.teacher = teacher;
      profile.phoneNumber = phoneNumber;
      await profile.save();

      return res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        data: profile,
      });
    }

    // Create new profile
    profile = new Profile({
      userId,
      name,
      rollNumber,
      class: className,
      department,
      teacher,
      phoneNumber,
    });

    await profile.save();

    res.status(201).json({
      success: true,
      message: "Profile created successfully",
      data: profile,
    });
  } catch (error) {
    // Handle duplicate rollNumber error
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Roll number already exists",
      });
    }
    res.status(500).json({
      success: false,
      message: "Error creating/updating profile",
      error: error.message,
    });
  }
};

// GET: Fetch all profiles
const getAllProfiles = async (req, res) => {
  try {
    const profiles = await Profile.find().populate("userId", "email");

    if (profiles.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No profiles found",
        data: [],
      });
    }

    res.status(200).json({
      success: true,
      message: "Profiles fetched successfully",
      total: profiles.length,
      data: profiles,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching profiles",
      error: error.message,
    });
  }
};

// GET: Fetch user's own profile
const getMyProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const profile = await Profile.findOne({ userId }).populate("userId", "email");

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile fetched successfully",
      data: profile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching profile",
      error: error.message,
    });
  }
};

// PUT: Update profile for the authenticated user
const updateProfile = async (req, res) => {
  try {
    const userId = req.user?.id;
    const { name, rollNumber, class: className, department, teacher, phoneNumber } = req.body;

    const updateData = {
      ...(name && { name }),
      ...(rollNumber && { rollNumber }),
      ...(className && { class: className }),
      ...(department && { department }),
      ...(teacher && { teacher }),
      ...(phoneNumber && { phoneNumber }),
    };

    const profile = await Profile.findOneAndUpdate(
      { userId },
      { $set: updateData },
      { new: true, runValidators: true }
    ).populate("userId", "email");

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: profile,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Roll number already exists",
      });
    }
    return res.status(500).json({
      success: false,
      message: "Error updating profile",
      error: error.message,
    });
  }
};

module.exports = {
  createProfile,
  getAllProfiles,
  getMyProfile,
  updateProfile,
};
