const express = require("express");
const router = express.Router();
const {
  adminLogin,
  adminCreateSlot,
  adminGetAllSessions,
  adminGetDoctors,
  adminAddDoctor,
  adminRemoveDoctor,
  adminCancelSession
} = require("../controllers/adminController");

router.post("/login", adminLogin);
router.post("/create-session", adminCreateSlot);
router.get("/sessions", adminGetAllSessions);
router.patch("/sessions/:id/cancel", adminCancelSession);
router.get("/doctors", adminGetDoctors);
router.post("/doctors", adminAddDoctor);
router.delete("/doctors/:doctorId", adminRemoveDoctor);

module.exports = router;
