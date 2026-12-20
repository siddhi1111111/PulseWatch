
const mongoose = require("mongoose");

const monitorHistorySchema = new mongoose.Schema({
  monitor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Monitor",
    required: true,
  },
  status: {
    type: String,
    enum: ["UP", "DOWN"],
    required: true,
  },
  responseTime: {
    type: Number,
    required: true,
  },
  checkedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model(
  "MonitorHistory",
  monitorHistorySchema
);
