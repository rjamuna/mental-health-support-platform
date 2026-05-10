const express = require("express");
const router = express.Router();
const {
  bookSession,
  getAllSessions,
  getSessionsForCounselor,
  getSessionsForUser
} = require("../controllers/sessionController");

// POST /api/sessions -> book session
router.post("/", bookSession);

// GET /api/sessions -> get all sessions (for counselor dashboard)
router.get("/", getAllSessions);

// GET /api/sessions/counselor/:counselorId -> get sessions for a counselor
router.get("/counselor/:counselorId", getSessionsForCounselor);

// GET /api/sessions/:userId -> get sessions for a user
router.get("/:userId", getSessionsForUser);

module.exports = router;

