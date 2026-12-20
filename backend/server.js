const analyticsRoutes = require("./routes/analyticsRoutes");
const express = require("express");
const cors = require("cors");
const cron = require("node-cron");
require("dotenv").config();

// Database connection
const connectDB = require("./config/db");

// Routes
const monitorRoutes = require("./routes/monitorRoutes");
const incidentRoutes = require("./routes/incidentRoutes");

// Monitoring service
const checkMonitors = require("./services/monitorService");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/analytics", analyticsRoutes);
// API Routes
app.use("/api/monitors", monitorRoutes);
app.use("/api/incidents", incidentRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("PulseWatch Backend is Running!");
});

// Health Check Route
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "PulseWatch API is healthy",
  });
});

// Server Port
const PORT = process.env.PORT || 5000;

// Start Server
const startServer = async () => {
  try {
    // Connect MongoDB
    await connectDB();

    // Start Express Server
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });

    // Run monitoring immediately
    await checkMonitors();

    // Automatic monitoring every minute
    cron.schedule("* * * * *", async () => {
      console.log("Starting automatic monitor check...");
      await checkMonitors();
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
