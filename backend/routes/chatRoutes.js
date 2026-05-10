const express = require("express");
const router = express.Router();
const {
  saveChatMessage,
  getChatHistory
} = require("../controllers/chatController");

// POST /api/chat -> save encrypted message
router.post("/", saveChatMessage);

// GET /api/chat/:sessionId -> get decrypted chat history
router.get("/:sessionId", getChatHistory);

module.exports = router;

