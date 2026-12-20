const mongoose = require("mongoose");

const monitorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    url: {
      type: String,
      required: true,
      trim: true,
    },

    status: {
      type: String,
      enum: ["UP", "DOWN", "PENDING"],
      default: "PENDING",
    },

    responseTime: {
      type: Number,
      default: 0,
    },

    uptime: {
      type: Number,
      default: 0,
    },

    lastChecked: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Monitor", monitorSchema);