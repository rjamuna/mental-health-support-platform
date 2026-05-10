const express = require("express");
const router = express.Router();
const {
  getCounselors,
  signupCounselor,
  loginCounselor,
  seedSampleCounselors
} = require("../controllers/counselorController");

router.get("/", getCounselors);
router.post("/signup", signupCounselor);
router.post("/login", loginCounselor);
router.post("/seed", seedSampleCounselors);

module.exports = router;
