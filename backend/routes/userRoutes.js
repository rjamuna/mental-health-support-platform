const express = require("express");
const router = express.Router();
const { createAnonymousUser } = require("../controllers/userController");

// POST /api/users -> create anonymous user
router.post("/", createAnonymousUser);

module.exports = router;

