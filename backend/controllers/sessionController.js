const Session = require("../models/Session");
const User = require("../models/User");

exports.bookSession = async (req, res) => {
  try {
    const { userId, counselorId, date, time } = req.body;

    if (!userId || !counselorId || !date || !time) {
      return res
        .status(400)
        .json({ message: "userId, counselorId, date, and time are required" });
    }

    const user = await User.findOne({ anonymousId: userId });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const newSession = await Session.create({
      userId: user._id,
      counselorId,
      date,
      time,
      status: "upcoming"
    });

    return res.status(201).json(newSession);
  } catch (error) {
    console.error("Error booking session:", error);
    return res.status(500).json({ message: "Failed to book session" });
  }
};

exports.getSessionsForUser = async (req, res) => {
  try {
    const user = await User.findOne({ anonymousId: req.params.userId });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const sessions = await Session.find({ userId: user._id })
      .populate("counselorId")
      .sort({ date: 1, time: 1 });

    return res.json(sessions);
  } catch (error) {
    console.error("Error fetching sessions:", error);
    return res.status(500).json({ message: "Failed to fetch sessions" });
  }
};

exports.getAllSessions = async (req, res) => {
  try {
    const sessions = await Session.find()
      .populate("counselorId")
      .populate("userId")
      .sort({ date: 1, time: 1 });

    return res.json(sessions);
  } catch (error) {
    console.error("Error fetching all sessions:", error);
    return res.status(500).json({ message: "Failed to fetch all sessions" });
  }
};

exports.getSessionsForCounselor = async (req, res) => {
  try {
    const sessions = await Session.find({ counselorId: req.params.counselorId })
      .populate("userId")
      .sort({ date: 1, time: 1 });

    return res.json(sessions);
  } catch (error) {
    console.error("Error fetching counselor sessions:", error);
    return res
      .status(500)
      .json({ message: "Failed to fetch counselor sessions" });
  }
};

