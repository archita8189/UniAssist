const express = require("express");

const router = express.Router();

const {
  markAttendance,
  getAttendance,
  getAttendanceSummary
} = require("../controllers/attendanceController");

const protect = require("../middleware/authMiddleware");


// Mark Attendance
router.post("/", protect, markAttendance);

// Get My Attendance
router.get("/", protect, getAttendance);
router.get("/summary", protect, getAttendanceSummary);


module.exports = router;