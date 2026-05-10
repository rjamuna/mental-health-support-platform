const ChatLog = require("../models/ChatLog");
const { encryptText, decryptText } = require("../utils/encryption");

exports.saveChatMessage = async (req, res) => {
  try {
    const { sessionId, sender, message } = req.body;

    if (!sessionId || !sender || !message) {
      return res
        .status(400)
        .json({ message: "sessionId, sender, and message are required" });
    }

    const encryptedMessage = encryptText(message);

    const chatEntry = await ChatLog.create({
      sessionId,
      sender,
      message: encryptedMessage
    });

    return res.status(201).json({
      _id: chatEntry._id,
      sessionId: chatEntry.sessionId,
      sender: chatEntry.sender,
      message,
      timestamp: chatEntry.timestamp
    });
  } catch (error) {
    console.error("Error saving chat message:", error);
    return res.status(500).json({ message: "Failed to save chat message" });
  }
};

exports.getChatHistory = async (req, res) => {
  try {
    const { sessionId } = req.params;

    const logs = await ChatLog.find({ sessionId }).sort({ timestamp: 1 });

    const result = logs.map((log) => ({
      _id: log._id,
      sessionId: log.sessionId,
      sender: log.sender,
      message: decryptText(log.message),
      timestamp: log.timestamp
    }));

    return res.json(result);
  } catch (error) {
    console.error("Error fetching chat history:", error);
    return res.status(500).json({ message: "Failed to fetch chat history" });
  }
};

