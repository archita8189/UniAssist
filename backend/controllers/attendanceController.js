const Attendance = require("../models/Attendance");
const Student = require("../models/Student");

// ================= MARK ATTENDANCE =================
const markAttendance = async (req, res) => {
  try {
    const { subject, date, status } = req.body;

    // Find logged-in student's profile
    const student = await Student.findOne({
      userId: req.user.id,
    });

    if (!student) {
      return res.status(404).json({
        message: "Student profile not found",
      });
    }

    // Create attendance record
    const attendance = await Attendance.create({
      studentId: student._id,
      subject,
      date,
      status,
    });

    res.status(201).json({
      message: "Attendance Marked Successfully",
      attendance,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// ================= GET MY ATTENDANCE =================
const getAttendance = async (req, res) => {
  try {
    // Find logged-in student's profile
    const student = await Student.findOne({
      userId: req.user.id,
    });

    if (!student) {
      return res.status(404).json({
        message: "Student profile not found",
      });
    }

    // Get attendance records
    const attendance = await Attendance.find({
      studentId: student._id,
    }).sort({ date: -1 });

    res.status(200).json({
      attendance,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// ================= ATTENDANCE SUMMARY =================
const getAttendanceSummary = async (req, res) => {
  try {
    // Find logged-in student's profile
    const student = await Student.findOne({
      userId: req.user.id,
    });

    if (!student) {
      return res.status(404).json({
        message: "Student profile not found",
      });
    }

    // Get all attendance records of the student
    const attendance = await Attendance.find({
      studentId: student._id,
    });

    const totalClasses = attendance.length;

    const present = attendance.filter(
      (record) => record.status === "Present"
    ).length;

    const absent = attendance.filter(
      (record) => record.status === "Absent"
    ).length;

    const percentage =
      totalClasses === 0
        ? 0
        : ((present / totalClasses) * 100).toFixed(2);

    res.status(200).json({
      totalClasses,
      present,
      absent,
      percentage: Number(percentage),
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


module.exports = {
  markAttendance,
  getAttendance,
  getAttendanceSummary,
};