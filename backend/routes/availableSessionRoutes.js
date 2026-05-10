const express = require("express");
const router = express.Router();
const {
  createSlot,
  getDoctorSlots,
  getAllAvailable,
  bookSlot,
  getPatientBookings
} = require("../controllers/availableSessionController");

router.get("/", getAllAvailable);
router.post("/", createSlot);
router.post("/book", bookSlot);
router.get("/doctor/:doctorId", getDoctorSlots);
router.get("/patient/:anonymousId", getPatientBookings);

module.exports = router;
