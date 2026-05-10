const mongoose = require("mongoose");

const chatLogSchema = new mongoose.Schema({
  sessionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Session",
    required: true
  },
  sender: {
    type: String,
    enum: ["user", "counselor"],
    required: true
  },
  message: {
    type: String,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

const ChatLog = mongoose.model("ChatLog", chatLogSchema);

module.exports = ChatLog;

