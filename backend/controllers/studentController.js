const Student = require("../models/Student");

// ================= CREATE STUDENT PROFILE =================
const createProfile = async (req, res) => {
  try {
    const {
      rollNumber,
      branch,
      semester,
      phone,
      dateOfBirth,
      address,
    } = req.body;

    // Check if profile already exists
    const existingProfile = await Student.findOne({
      userId: req.user.id,
    });

    if (existingProfile) {
      return res.status(400).json({
        message: "Student profile already exists",
      });
    }

    // Create profile
    const student = await Student.create({
      userId: req.user.id,
      rollNumber,
      branch,
      semester,
      phone,
      dateOfBirth,
      address,
    });

    res.status(201).json({
      message: "Student Profile Created Successfully",
      student,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// ================= GET MY PROFILE =================
const getProfile = async (req, res) => {
  try {
    const student = await Student.findOne({
      userId: req.user.id,
    }).populate("userId", "name email role");

    if (!student) {
      return res.status(404).json({
        message: "Student profile not found",
      });
    }

    res.status(200).json({
      student,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// ================= UPDATE STUDENT PROFILE =================
const updateProfile = async (req, res) => {
  try {
    const {
      rollNumber,
      branch,
      semester,
      phone,
      dateOfBirth,
      address,
    } = req.body;

    const student = await Student.findOneAndUpdate(
      { userId: req.user.id },
      {
        rollNumber,
        branch,
        semester,
        phone,
        dateOfBirth,
        address,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!student) {
      return res.status(404).json({
        message: "Student profile not found",
      });
    }

    res.status(200).json({
      message: "Student Profile Updated Successfully",
      student,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


module.exports = {
  createProfile,
  getProfile,
  updateProfile,
};