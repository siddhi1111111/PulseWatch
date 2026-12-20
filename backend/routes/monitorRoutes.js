
const express = require("express");
const router = express.Router();
const Monitor = require("../models/Monitor");

// GET: All monitors
router.get("/", async (req, res) => {
  try {
    const monitors = await Monitor.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: monitors.length,
      monitors,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch monitors",
    });
  }
});

// POST: Add a new monitor
router.post("/", async (req, res) => {
  try {
    const { name, url } = req.body;

    const trimmedName = typeof name === "string" ? name.trim() : "";
    const trimmedUrl = typeof url === "string" ? url.trim() : "";

    if (!trimmedName) {
      return res.status(400).json({
        success: false,
        message: "Monitor name is required",
      });
    }

    if (!trimmedUrl) {
      return res.status(400).json({
        success: false,
        message: "Monitor URL is required",
      });
    }

    let parsedUrl;

    try {
      parsedUrl = new URL(trimmedUrl);
    } catch {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid URL",
      });
    }

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      return res.status(400).json({
        success: false,
        message: "Only HTTP and HTTPS URLs are allowed",
      });
    }

    if (parsedUrl.username || parsedUrl.password) {
      return res.status(400).json({
        success: false,
        message: "URLs containing a username or password are not allowed",
      });
    }

    const monitor = await Monitor.create({
      name: trimmedName,
      url: parsedUrl.toString(),
    });

    res.status(201).json({
      success: true,
      message: "Monitor added successfully",
      monitor,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add monitor",
    });
  }
});

// DELETE: Remove a monitor
router.delete("/:id", async (req, res) => {
  try {
    const monitor = await Monitor.findByIdAndDelete(req.params.id);

    if (!monitor) {
      return res.status(404).json({
        success: false,
        message: "Monitor not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Monitor deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid monitor ID",
    });
  }
});

module.exports = router;
