
const express = require("express");
const router = express.Router();

const Monitor = require("../models/Monitor");
const MonitorHistory = require("../models/MonitorHistory");
const Incident = require("../models/Incident");

// Analytics dashboard API
router.get("/", async (req, res) => {
  try {
    const monitors = await Monitor.find();
    const incidents = await Incident.find();

    const totalMonitors = monitors.length;

    const online = monitors.filter(
      (m) => m.status === "UP"
    ).length;

    const offline = monitors.filter(
      (m) => m.status === "DOWN"
    ).length;

    const averageResponse = totalMonitors
      ? Math.round(
          monitors.reduce(
            (sum, m) => sum + (m.responseTime || 0),
            0
          ) / totalMonitors
        )
      : 0;

    const averageUptime = totalMonitors
      ? Number(
          (
            monitors.reduce(
              (sum, m) => sum + (m.uptime || 0),
              0
            ) / totalMonitors
          ).toFixed(2)
        )
      : 0;

    const history = await MonitorHistory.find()
      .sort({ checkedAt: -1 })
      .limit(100);

    const openIncidents = incidents.filter(
      (i) => i.status === "OPEN"
    ).length;

    const resolvedIncidents = incidents.filter(
      (i) => i.status === "RESOLVED"
    ).length;

    res.json({
      success: true,
      analytics: {
        totalMonitors,
        online,
        offline,
        averageResponse,
        averageUptime,
        totalIncidents: incidents.length,
        openIncidents,
        resolvedIncidents,
        history,
      },
    });
  } catch (error) {
    console.error("Analytics error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch analytics",
    });
  }
});

module.exports = router;
