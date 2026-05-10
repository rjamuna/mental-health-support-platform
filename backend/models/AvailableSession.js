const mongoose = require("mongoose");

const availableSessionSchema = new mongoose.Schema({
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Counselor",
    required: true
  },
  date: { type: String, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  status: {
    type: String,
    enum: ["available", "booked", "completed", "cancelled"],
    default: "available"
  },
  createdBy: {
    type: String,
    enum: ["doctor", "admin"],
    required: true
  },
  bookedByUserId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("AvailableSession", availableSessionSchema);
