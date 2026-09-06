const express = require("express");

const router = express.Router();

const {
  createProfile,
  getProfile,
  updateProfile
} = require("../controllers/studentController");

const protect = require("../middleware/authMiddleware");


// Create Student Profile
router.post("/profile", protect, createProfile);

// Get My Profile
router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);


module.exports = router;