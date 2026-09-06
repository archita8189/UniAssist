// ===============================
// Imports
// ===============================

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

const connectDB = require("./config/db");


// ===============================
// Config
// ===============================

dotenv.config();

connectDB();

const app = express();

console.log("Backend folder:", __dirname);

console.log(
    "Dashboard exists:",
    require("fs").existsSync(
        path.join(__dirname, "../frontend/dashboard.html")
    )
);
// ===============================
// Middlewares
// ===============================

app.use(cors())
app.use(express.json());


// ===============================
// Serve Frontend Files
// ===============================

// frontend folder ko public banayega
app.use(express.static(path.join(__dirname, "../frontend")));


// ===============================
// Routes
// ===============================

// Test Route
app.get("/", (req, res) => {
    res.send("UniAssist Backend Running 🚀");
});
app.get("/dashboard.html", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/dashboard.html"));
});
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/students", require("./routes/studentRoutes"));
app.use("/api/attendance", require("./routes/attendanceRoutes"));
// Example API Route
// app.use("/api/auth", require("./routes/auth"));


// ===============================
// Server
// ===============================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});