
const Monitor = require("../models/Monitor");
const Incident = require("../models/Incident");
const MonitorHistory = require("../models/MonitorHistory");
const axios = require("axios");

const checkMonitors = async () => {
  try {
    const monitors = await Monitor.find();

    for (const monitor of monitors) {
      const startTime = Date.now();
      let status = "DOWN";
      let responseTime = 0;

      try {
        const response = await axios.get(monitor.url, {
          timeout: 10000,
          maxRedirects: 0,
          validateStatus: () => true,
        });

        responseTime = Date.now() - startTime;

        status =
          response.status >= 200 && response.status < 400
            ? "UP"
            : "DOWN";

      } catch (error) {
        responseTime = Date.now() - startTime;
        status = "DOWN";
      }

      const previousStatus = monitor.status;

      // Save monitoring history
      await MonitorHistory.create({
        monitor: monitor._id,
        status,
        responseTime,
        checkedAt: new Date(),
      });

      // Calculate uptime percentage from recorded checks
      const history = await MonitorHistory.find({
        monitor: monitor._id,
      }).sort({ checkedAt: -1 });

      const totalChecks = history.length;
      const successfulChecks = history.filter(
        (item) => item.status === "UP"
      ).length;

      const uptime = totalChecks
        ? Number(
            ((successfulChecks / totalChecks) * 100).toFixed(2)
          )
        : 0;

      // Update monitor
      await Monitor.findByIdAndUpdate(monitor._id, {
        status,
        responseTime,
        uptime,
        lastChecked: new Date(),
      });

      // Create incident when API goes DOWN
      if (status === "DOWN" && previousStatus !== "DOWN") {
        await Incident.create({
          monitor: monitor._id,
          monitorName: monitor.name,
          url: monitor.url,
          status: "OPEN",
          startedAt: new Date(),
        });
      }

      // Resolve incident when API recovers
      if (status === "UP" && previousStatus === "DOWN") {
        await Incident.findOneAndUpdate(
          {
            monitor: monitor._id,
            status: "OPEN",
          },
          {
            status: "RESOLVED",
            resolvedAt: new Date(),
          },
          { sort: { startedAt: -1 } }
        );
      }
    }

    console.log("Monitor check and uptime tracking completed!");

  } catch (error) {
    console.error("Monitoring error:", error.message);
  }
};

module.exports = checkMonitors;
